import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

export interface ResearchResult {
  summary: string;
  keyPoints: string[];
  sources: { title: string; url: string; relevance: string }[];
  relatedTopics: string[];
  targetAudience: string;
  contentOpportunities: string[];
}

@Injectable()
export class ResearchAgent {
  private readonly logger = new Logger(ResearchAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async research(topic: string, targetKeywords: string[]): Promise<ResearchResult> {
    this.logger.log(`Researching topic: ${topic}`);

    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an expert content researcher. Research the given topic thoroughly and return a JSON response with the following structure:
{
  "summary": "comprehensive topic summary",
  "keyPoints": ["key point 1", "key point 2"],
  "sources": [{"title": "source title", "url": "https://example.com", "relevance": "why this is relevant"}],
  "relatedTopics": ["related topic 1"],
  "targetAudience": "who this content is for",
  "contentOpportunities": ["content angle 1", "content angle 2"]
}`,
        },
        {
          role: 'user',
          content: `Research this topic: "${topic}"\nTarget keywords: ${targetKeywords.join(', ')}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.3,
    });

    try {
      return JSON.parse(result.content) as ResearchResult;
    } catch {
      return {
        summary: result.content,
        keyPoints: [],
        sources: [],
        relatedTopics: [],
        targetAudience: 'General audience',
        contentOpportunities: [],
      };
    }
  }
}
