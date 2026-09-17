import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

export interface KeywordResult {
  primaryKeyword: string;
  secondaryKeywords: string[];
  lsiKeywords: string[];
  longTailKeywords: string[];
  searchIntent: string;
  keywordDifficulty: number;
  recommendations: string[];
}

@Injectable()
export class KeywordAgent {
  private readonly logger = new Logger(KeywordAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async analyze(topic: string, targetKeywords: string[]): Promise<KeywordResult> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an expert SEO keyword strategist. Analyze the topic and keywords and return JSON:
{
  "primaryKeyword": "main keyword to target",
  "secondaryKeywords": ["keyword1", "keyword2"],
  "lsiKeywords": ["semantically related term1"],
  "longTailKeywords": ["long tail phrase 1"],
  "searchIntent": "informational|commercial|transactional|navigational",
  "keywordDifficulty": 45,
  "recommendations": ["recommendation 1"]
}`,
        },
        {
          role: 'user',
          content: `Topic: "${topic}"\nProvided keywords: ${targetKeywords.join(', ')}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.2,
    });

    try {
      return JSON.parse(result.content);
    } catch {
      return {
        primaryKeyword: targetKeywords[0] || topic,
        secondaryKeywords: targetKeywords.slice(1),
        lsiKeywords: [],
        longTailKeywords: [],
        searchIntent: 'informational',
        keywordDifficulty: 50,
        recommendations: [],
      };
    }
  }
}
