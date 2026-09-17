import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

export interface OutlineSection {
  heading: string;
  level: number;
  description: string;
  wordCount: number;
  keywords: string[];
  suggestedVisualType?: string; // DIAGRAM | CHART | REAL_PHOTOGRAPH | STEP_BY_STEP
}

export interface OutlineResult {
  title: string;
  metaDescription: string;
  sections: OutlineSection[];
  estimatedWordCount: number;
  searchIntent: string;
  structureType: 'tutorial' | 'comparison' | 'product_evaluation' | 'technical_deepdive' | 'actionable_guide';
}

@Injectable()
export class OutlineAgent {
  private readonly logger = new Logger(OutlineAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  /**
   * Generates dynamic, intent-specific outlines (Req 3)
   */
  async generate(
    topic: string,
    keywords: string[],
    targetWordCount: number = 2000,
    searchIntent?: string,
  ): Promise<OutlineResult> {
    this.logger.log(`Synthesizing dynamic intent-based outline for: "${topic}"`);

    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are a master content strategist. Your mission is to create a tailor-made outline that directly serves the search intent.

CRITICAL OUTLINE RULES (Req 3):
- NEVER generate cookie-cutter outlines:
  [DO NOT USE]: Intro -> What is X? -> Benefits of X -> Why X is important -> How X works -> Best practices -> Conclusion.
- Tailor structure directly to the topic and search intent:
  1. Tutorial / How-To -> Focus on concrete sequential steps, prerequisites, and troubleshooting.
  2. Comparison -> Focus on key differences, benchmark matrices, and trade-offs.
  3. Product / Tool -> Focus on specific use cases, limitations, pricing breakdown, and decision factors.
  4. Technical Deep Dive -> Focus on architectural concepts, implementation examples, and performance caveats.

Return valid JSON in this format:
{
  "title": "Engaging, direct human title",
  "metaDescription": "Direct, problem-solving meta description (150-160 chars)",
  "searchIntent": "Informational | Commercial | Transactional | Navigational",
  "structureType": "tutorial | comparison | product_evaluation | technical_deepdive | actionable_guide",
  "sections": [
    {
      "heading": "Heading title",
      "level": 2,
      "description": "Concrete points and examples to cover (no fluff)",
      "wordCount": 350,
      "keywords": ["keyword1"],
      "suggestedVisualType": "DIAGRAM | REAL_PHOTOGRAPH | CHART | STEP_BY_STEP"
    }
  ],
  "estimatedWordCount": ${targetWordCount}
}`,
        },
        {
          role: 'user',
          content: `Topic: "${topic}"
Primary keyword: ${keywords[0]}
Secondary keywords: ${keywords.slice(1).join(', ')}
${searchIntent ? `Search Intent: ${searchIntent}` : ''}
Target word count: ${targetWordCount}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.4,
    });

    try {
      return JSON.parse(result.content);
    } catch {
      return {
        title: topic,
        metaDescription: `Comprehensive guide exploring ${topic}.`,
        sections: [
          {
            heading: `Understanding ${topic}`,
            level: 2,
            description: 'Immediate breakdown of core principles and problem setting.',
            wordCount: 500,
            keywords: [keywords[0] || topic],
            suggestedVisualType: 'REAL_PHOTOGRAPH',
          },
        ],
        estimatedWordCount: targetWordCount,
        searchIntent: 'Informational',
        structureType: 'actionable_guide',
      };
    }
  }
}
