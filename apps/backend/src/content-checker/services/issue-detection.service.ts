import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AIProviderService } from '../../ai/providers/ai-provider.service';

@Injectable()
export class IssueDetectionService {
  constructor(
    private prisma: PrismaService,
    private aiProvider: AIProviderService,
  ) {}

  async detectIssues(documentId: string, content: string) {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `Detect all content issues and return JSON with categorized issues:
{
  "issues": [
    {
      "category": "CRITICAL|HIGH|MEDIUM|LOW",
      "type": "AI_PATTERN|SEO|GRAMMAR|READABILITY|FACT_CHECK|BRAND_VOICE|CITATION|STRUCTURE|KEYWORD",
      "title": "Issue title",
      "description": "Detailed description",
      "startOffset": 0,
      "endOffset": 100
    }
  ],
  "suggestions": [
    {
      "issueType": "AI_PATTERN",
      "problem": "Problem description",
      "reason": "Why this is an issue",
      "suggestion": "How to fix it",
      "startOffset": 0,
      "endOffset": 100
    }
  ]
}`,
        },
        {
          role: 'user',
          content: `Detect issues in:\n${content.slice(0, 4000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.2,
    });

    try {
      const parsed = JSON.parse(result.content);

      // Save issues
      await this.prisma.contentCheckerIssue.deleteMany({ where: { documentId } });
      if (parsed.issues?.length > 0) {
        await this.prisma.contentCheckerIssue.createMany({
          data: parsed.issues.map((issue: any) => ({
            documentId,
            category: issue.category,
            type: issue.type,
            title: issue.title,
            description: issue.description,
            startOffset: issue.startOffset,
            endOffset: issue.endOffset,
          })),
        });
      }

      // Save suggestions
      await this.prisma.contentCheckerSuggestion.deleteMany({ where: { documentId } });
      if (parsed.suggestions?.length > 0) {
        await this.prisma.contentCheckerSuggestion.createMany({
          data: parsed.suggestions.map((s: any) => ({
            documentId,
            issueType: s.issueType,
            problem: s.problem,
            reason: s.reason,
            suggestion: s.suggestion,
            startOffset: s.startOffset,
            endOffset: s.endOffset,
          })),
        });
      }

      return parsed;
    } catch {
      return { issues: [], suggestions: [] };
    }
  }
}
