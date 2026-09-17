import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

@Injectable()
export class OptimizationAgent {
  private readonly logger = new Logger(OptimizationAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async optimize(
    content: string,
    primaryKeyword: string,
    targetScore: number,
  ): Promise<{ optimizedContent: string; changes: string[] }> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an SEO content optimizer. Optimize the content to better incorporate the keyword naturally and improve SEO score. Return JSON:
{
  "optimizedContent": "the full optimized content",
  "changes": ["Changed intro to include keyword naturally", "Added FAQ section"]
}`,
        },
        {
          role: 'user',
          content: `Optimize for keyword: "${primaryKeyword}"\nTarget SEO score: ${targetScore}/100\n\nContent:\n${content.slice(0, 4000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.4,
      maxTokens: 6000,
    });

    try {
      return JSON.parse(result.content);
    } catch {
      return { optimizedContent: content, changes: [] };
    }
  }
}
