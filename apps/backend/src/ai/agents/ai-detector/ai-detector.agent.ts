import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

export interface AIDetectionResult {
  aiProbability: number;
  humanLikeScore: number;
  aiPatternScore: number;
  confidenceLevel: 'Low' | 'Medium' | 'High';
  assessment: string;
  patterns: {
    name: string;
    detected: boolean;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }[];
  sectionScores: { index: number; content: string; score: number; level: string }[];
}

@Injectable()
export class AIDetectorAgent {
  private readonly logger = new Logger(AIDetectorAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async detect(content: string): Promise<AIDetectionResult> {
    this.logger.log('Running AI detection analysis');

    const paragraphs = content.split(/\n\n+/).filter(Boolean);

    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an AI content detection specialist. Analyze text for AI writing patterns.

IMPORTANT DISCLAIMER: This is a likelihood assessment only. It cannot definitively prove authorship.

Return JSON:
{
  "aiProbability": 72,
  "humanLikeScore": 28,
  "aiPatternScore": 65,
  "confidenceLevel": "Medium",
  "assessment": "The content contains several patterns commonly associated with AI-generated writing, including repetitive sentence structures and generic transitions.",
  "patterns": [
    {"name": "Repetitive sentence structures", "detected": true, "severity": "medium", "description": "Multiple sentences follow the same subject-verb-object pattern"},
    {"name": "Generic introductions", "detected": true, "severity": "high", "description": "Opening paragraph uses broad, non-specific statements"},
    {"name": "Overuse of transition phrases", "detected": false, "severity": "low", "description": ""},
    {"name": "Predictable conclusions", "detected": true, "severity": "medium", "description": ""},
    {"name": "Lack of specific examples", "detected": true, "severity": "high", "description": ""},
    {"name": "Uniform writing style", "detected": true, "severity": "medium", "description": ""},
    {"name": "Keyword repetition", "detected": false, "severity": "low", "description": ""}
  ],
  "sectionScores": [
    {"index": 0, "content": "paragraph preview...", "score": 80, "level": "high"},
    {"index": 1, "content": "paragraph preview...", "score": 40, "level": "low"}
  ]
}`,
        },
        {
          role: 'user',
          content: `Analyze this content for AI patterns:\n\n${content.slice(0, 4000)}\n\nParagraphs for section scoring:\n${paragraphs.slice(0, 10).map((p, i) => `[${i}]: ${p.slice(0, 100)}`).join('\n')}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.1,
    });

    try {
      return JSON.parse(result.content);
    } catch {
      return {
        aiProbability: 50,
        humanLikeScore: 50,
        aiPatternScore: 50,
        confidenceLevel: 'Low',
        assessment: 'Analysis could not be completed. Please try again.',
        patterns: [],
        sectionScores: [],
      };
    }
  }
}
