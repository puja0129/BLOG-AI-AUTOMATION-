import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { QueueService } from '../queues/queue.service';
import { QUEUE_NAMES } from '../queues/queue.constants';
import { AIDetectorAgent } from '../ai/agents/ai-detector/ai-detector.agent';
import { SeoAgent } from '../ai/agents/seo/seo.agent';
import { FactCheckerAgent } from '../ai/agents/fact-checker/fact-checker.agent';
import { EditorAgent } from '../ai/agents/editor/editor.agent';
import { AIProviderService } from '../ai/providers/ai-provider.service';
import { ContentQualityService } from './services/content-quality.service';
import { SimilarityService } from './services/similarity.service';
import { BrandVoiceService } from './services/brand-voice.service';
import { CitationService } from './services/citation.service';
import { IssueDetectionService } from './services/issue-detection.service';
import { AnalyzeContentDto } from './dto/analyze-content.dto';
import * as crypto from 'crypto';

@Injectable()
export class ContentCheckerService {
  private readonly logger = new Logger(ContentCheckerService.name);

  constructor(
    private prisma: PrismaService,
    private queueService: QueueService,
    private aiDetector: AIDetectorAgent,
    private seoAgent: SeoAgent,
    private factChecker: FactCheckerAgent,
    private editorAgent: EditorAgent,
    private aiProvider: AIProviderService,
    private qualityService: ContentQualityService,
    private similarityService: SimilarityService,
    private brandVoiceService: BrandVoiceService,
    private citationService: CitationService,
    private issueDetection: IssueDetectionService,
  ) {}

  async submitForAnalysis(userId: string, dto: AnalyzeContentDto) {
    const contentHash = crypto
      .createHash('sha256')
      .update(dto.content)
      .digest('hex');

    const wordCount = dto.content.split(/\s+/).filter(Boolean).length;

    // Create project
    const project = await this.prisma.contentCheckerProject.create({
      data: { userId, name: dto.name, sourceType: dto.sourceType || 'paste', sourceUrl: dto.sourceUrl },
    });

    // Create document
    const doc = await this.prisma.contentCheckerDocument.create({
      data: {
        projectId: project.id,
        title: dto.title,
        content: dto.content,
        contentHash,
        wordCount,
        analysisStatus: 'processing',
      },
    });

    // Queue comprehensive analysis
    await this.queueService.addJob(
      QUEUE_NAMES.CONTENT_CHECKER,
      'full-analysis',
      { documentId: doc.id, content: dto.content, options: dto.options },
    );

    return { documentId: doc.id, projectId: project.id, status: 'processing', wordCount };
  }

  async runAIAnalysis(documentId: string) {
    const doc = await this.getDocument(documentId);
    const result = await this.aiDetector.detect(doc.content);

    await this.prisma.aIDetectionResult.upsert({
      where: { documentId },
      create: { documentId, ...result },
      update: { ...result },
    });

    await this.prisma.contentCheckerDocument.update({
      where: { id: documentId },
      data: { aiProbability: result.aiProbability, aiConfidence: result.confidenceLevel },
    });

    return result;
  }

  async runSeoAnalysis(documentId: string) {
    const doc = await this.getDocument(documentId);
    const result = await this.seoAgent.analyze(doc.content, '', []);

    await this.prisma.seoCheckResult.upsert({
      where: { documentId },
      create: {
        documentId,
        overallScore: result.overallScore,
        readabilityScore: result.readabilityScore,
        keywordScore: result.keywordScore,
        structureScore: result.structureScore,
        intentScore: result.intentScore,
        primaryKeyword: result.primaryKeyword,
        keywordDensity: result.keywordDensity,
        wordCount: result.wordCount,
        issues: result.issues,
        recommendations: result.recommendations,
      },
      update: {
        overallScore: result.overallScore,
        issues: result.issues,
        recommendations: result.recommendations,
      },
    });

    await this.prisma.contentCheckerDocument.update({
      where: { id: documentId },
      data: { seoScore: result.overallScore },
    });

    return result;
  }

  async runFactCheck(documentId: string) {
    const doc = await this.getDocument(documentId);
    const result = await this.factChecker.check(doc.content);

    // Save individual claims
    await this.prisma.factCheckResult.deleteMany({ where: { documentId } });
    if (result.claims.length > 0) {
      await this.prisma.factCheckResult.createMany({
        data: result.claims.map((c) => ({
          documentId,
          claim: c.claim,
          status: c.status,
          confidence: c.confidence,
          notes: c.notes,
          source: c.source,
        })),
      });
    }

    await this.prisma.contentCheckerDocument.update({
      where: { id: documentId },
      data: { factScore: result.overallScore },
    });

    return result;
  }

  async runSimilarityCheck(documentId: string) {
    const doc = await this.getDocument(documentId);
    return this.similarityService.check(documentId, doc.content);
  }

  async runBrandVoiceCheck(documentId: string) {
    const doc = await this.getDocument(documentId);
    return this.brandVoiceService.check(documentId, doc.content);
  }

  async getAnalysis(documentId: string) {
    return this.prisma.contentCheckerDocument.findUniqueOrThrow({
      where: { id: documentId },
      include: {
        aiDetectionResult: true,
        qualityResult: true,
        seoCheckResult: true,
        factCheckResults: true,
        citationResults: true,
        similarityResults: true,
        brandVoiceResult: true,
        issues: { orderBy: { category: 'asc' } },
        suggestions: true,
        sections: true,
      },
    });
  }

  async getFullReport(documentId: string) {
    const analysis = await this.getAnalysis(documentId);

    // Calculate overall score
    const scores = [
      analysis.aiProbability != null ? 100 - analysis.aiProbability : null,
      analysis.qualityScore,
      analysis.seoScore,
      analysis.readabilityScore,
      analysis.factScore,
      analysis.brandVoiceScore,
    ].filter(Boolean) as number[];

    const overallScore =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0;

    return {
      ...analysis,
      overallScore,
      summary: {
        aiLikelihood: analysis.aiProbability,
        contentQuality: analysis.qualityScore,
        seoScore: analysis.seoScore,
        readability: analysis.readabilityScore,
        factVerification: analysis.factScore,
        brandVoice: analysis.brandVoiceScore,
        originality: analysis.similarityScore != null ? 100 - analysis.similarityScore : null,
        overallScore,
      },
      plagiarismNote:
        'External plagiarism verification is not configured. Results shown are AI-based similarity scores only.',
    };
  }

  async rewriteSection(
    documentId: string,
    section: string,
    instruction: string,
  ) {
    const doc = await this.getDocument(documentId);
    const rewritten = await this.editorAgent.rewriteSection(
      section,
      instruction,
      doc.title || '',
    );

    // Save version
    const latestVersion = await this.prisma.contentCheckerVersion.count({
      where: { documentId },
    });
    await this.prisma.contentCheckerVersion.create({
      data: {
        documentId,
        version: latestVersion + 1,
        content: doc.content,
      },
    });

    return { rewritten };
  }

  async exportReport(documentId: string, format: 'pdf' | 'json') {
    const report = await this.getFullReport(documentId);
    if (format === 'json') return report;
    // PDF export would require a PDF library — return JSON for now
    return { message: 'PDF export coming soon', data: report };
  }

  async listProjects(userId: string) {
    return this.prisma.contentCheckerProject.findMany({
      where: { userId },
      include: {
        documents: {
          select: {
            id: true,
            title: true,
            analysisStatus: true,
            overallScore: true,
            wordCount: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  private async getDocument(documentId: string) {
    const doc = await this.prisma.contentCheckerDocument.findUnique({
      where: { id: documentId },
    });
    if (!doc) throw new NotFoundException('Document not found');
    return doc;
  }
}
