import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

export interface SeoAnalysisResult {
  overallScore: number;
  readabilityScore: number;
  keywordScore: number;
  structureScore: number;
  intentScore: number;
  primaryKeyword: string;
  keywordDensity: number;
  wordCount: number;
  issues: { type: string; severity: string; message: string }[];
  recommendations: string[];
}

@Injectable()
export class SeoAgent {
  private readonly logger = new Logger(SeoAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async analyze(
    content: string,
    primaryKeyword: string,
    secondaryKeywords: string[],
  ): Promise<SeoAnalysisResult> {
    const wordCount = content.split(/\s+/).length;
    const keywordCount = (content.toLowerCase().match(new RegExp(primaryKeyword.toLowerCase(), 'g')) || []).length;
    const keywordDensity = wordCount > 0 ? (keywordCount / wordCount) * 100 : 0;

    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an expert SEO analyst. Analyze the content and return JSON with scores from 0-100:
{
  "overallScore": 85,
  "readabilityScore": 82,
  "keywordScore": 88,
  "structureScore": 85,
  "intentScore": 84,
  "issues": [{"type": "keyword_density", "severity": "medium", "message": "issue description"}],
  "recommendations": ["Add more internal links", "Improve meta description"]
}`,
        },
        {
          role: 'user',
          content: `Analyze this content for SEO:\n\nPrimary keyword: ${primaryKeyword}\nSecondary keywords: ${secondaryKeywords.join(', ')}\nWord count: ${wordCount}\nKeyword density: ${keywordDensity.toFixed(2)}%\n\nContent (first 2000 chars):\n${content.slice(0, 2000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.2,
    });

    try {
      const parsed = JSON.parse(result.content);
      return {
        ...parsed,
        primaryKeyword,
        keywordDensity,
        wordCount,
      };
    } catch {
      return {
        overallScore: 70,
        readabilityScore: 70,
        keywordScore: 70,
        structureScore: 70,
        intentScore: 70,
        primaryKeyword,
        keywordDensity,
        wordCount,
        issues: [],
        recommendations: [],
      };
    }
  }
}
