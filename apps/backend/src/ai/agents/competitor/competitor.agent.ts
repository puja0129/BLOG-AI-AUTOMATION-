import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

@Injectable()
export class CompetitorAgent {
  private readonly logger = new Logger(CompetitorAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async analyze(
    topic: string,
    competitorContent: string,
  ): Promise<{
    strengths: string[];
    gaps: string[];
    opportunities: string[];
    contentAngles: string[];
  }> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `Analyze competitor content and return JSON:
{
  "strengths": ["what competitor does well"],
  "gaps": ["what competitor is missing"],
  "opportunities": ["how to outperform"],
  "contentAngles": ["unique angles to take"]
}`,
        },
        {
          role: 'user',
          content: `Topic: ${topic}\n\nCompetitor content preview:\n${competitorContent.slice(0, 2000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.3,
    });

    try {
      return JSON.parse(result.content);
    } catch {
      return { strengths: [], gaps: [], opportunities: [], contentAngles: [] };
    }
  }
}
