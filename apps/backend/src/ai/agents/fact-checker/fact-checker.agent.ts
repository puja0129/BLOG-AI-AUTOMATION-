import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

export interface FactCheckClaim {
  claim: string;
  status: 'VERIFIED' | 'LIKELY_CORRECT' | 'NEEDS_VERIFICATION' | 'POTENTIALLY_INCORRECT' | 'UNSUPPORTED';
  confidence: number;
  notes: string;
  source?: string;
}

export interface FactCheckResult {
  totalClaims: number;
  verifiedClaims: number;
  needsVerification: number;
  potentiallyIncorrect: number;
  overallScore: number;
  claims: FactCheckClaim[];
}

@Injectable()
export class FactCheckerAgent {
  private readonly logger = new Logger(FactCheckerAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async check(content: string): Promise<FactCheckResult> {
    this.logger.log('Running fact check analysis');

    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an expert fact-checker. Extract and evaluate factual claims from blog content.
Return JSON:
{
  "totalClaims": 10,
  "verifiedClaims": 7,
  "needsVerification": 2,
  "potentiallyIncorrect": 1,
  "overallScore": 85,
  "claims": [
    {
      "claim": "exact claim from text",
      "status": "VERIFIED|LIKELY_CORRECT|NEEDS_VERIFICATION|POTENTIALLY_INCORRECT|UNSUPPORTED",
      "confidence": 90,
      "notes": "explanation of assessment",
      "source": "suggested source URL or name"
    }
  ]
}

Important: Be balanced and fair. Mark uncertain claims as NEEDS_VERIFICATION rather than POTENTIALLY_INCORRECT unless you are very confident of inaccuracy.`,
        },
        {
          role: 'user',
          content: `Fact-check this content (analyze first 3000 chars):\n\n${content.slice(0, 3000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.1,
    });

    try {
      return JSON.parse(result.content);
    } catch {
      return {
        totalClaims: 0,
        verifiedClaims: 0,
        needsVerification: 0,
        potentiallyIncorrect: 0,
        overallScore: 75,
        claims: [],
      };
    }
  }
}
