import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AIProviderService } from '../../ai/providers/ai-provider.service';

@Injectable()
export class ContentQualityService {
  constructor(
    private prisma: PrismaService,
    private aiProvider: AIProviderService,
  ) {}

  async analyze(documentId: string, content: string) {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `Analyze content quality and return JSON:
{
  "overallScore": 84,
  "readabilityScore": 82,
  "grammarScore": 90,
  "clarityScore": 85,
  "depthScore": 80,
  "engagementScore": 82,
  "originalityScore": 78,
  "toneScore": 88,
  "issues": [
    {"type": "paragraph_length", "severity": "low", "message": "Paragraph 3 is too long (>200 words)"},
    {"type": "grammar", "severity": "medium", "message": "Passive voice overuse detected"}
  ]
}`,
        },
        {
          role: 'user',
          content: `Analyze quality of:\n${content.slice(0, 4000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.2,
    });

    try {
      const parsed = JSON.parse(result.content);
      await this.prisma.contentQualityResult.upsert({
        where: { documentId },
        create: { documentId, ...parsed },
        update: parsed,
      });

      await this.prisma.contentCheckerDocument.update({
        where: { id: documentId },
        data: {
          qualityScore: parsed.overallScore,
          readabilityScore: parsed.readabilityScore,
        },
      });

      return parsed;
    } catch {
      return { overallScore: 70, issues: [] };
    }
  }
}
