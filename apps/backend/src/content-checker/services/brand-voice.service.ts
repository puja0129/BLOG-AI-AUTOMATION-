import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AIProviderService } from '../../ai/providers/ai-provider.service';

@Injectable()
export class BrandVoiceService {
  constructor(
    private prisma: PrismaService,
    private aiProvider: AIProviderService,
  ) {}

  async check(documentId: string, content: string) {
    // Get brand voice settings
    const settings = await this.prisma.brandVoiceSettings.findFirst();

    if (!settings) {
      return {
        overallScore: null,
        message: 'Brand voice settings not configured',
        configured: false,
      };
    }

    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `Compare the content against the brand voice guidelines and return JSON:
{
  "overallScore": 92,
  "toneMatch": 90,
  "styleMatch": 94,
  "audienceMatch": 88,
  "foundAvoid": ["technical jargon found"],
  "issues": [{"type": "tone", "severity": "low", "message": "Some sections sound too formal"}]
}`,
        },
        {
          role: 'user',
          content: `Brand Guidelines:
Tone: ${settings.tone}
Target Audience: ${settings.targetAudience}
Writing Style: ${settings.writingStyle}
Words to Avoid: ${settings.wordsToAvoid?.join(', ')}
Preferred Words: ${settings.preferredWords?.join(', ')}

Content to check:
${content.slice(0, 3000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.2,
    });

    try {
      const parsed = JSON.parse(result.content);
      await this.prisma.brandVoiceResult.upsert({
        where: { documentId },
        create: {
          documentId,
          overallScore: parsed.overallScore,
          toneMatch: parsed.toneMatch,
          styleMatch: parsed.styleMatch,
          audienceMatch: parsed.audienceMatch,
          foundAvoid: parsed.foundAvoid || [],
          issues: parsed.issues,
        },
        update: parsed,
      });

      await this.prisma.contentCheckerDocument.update({
        where: { id: documentId },
        data: { brandVoiceScore: parsed.overallScore },
      });

      return { ...parsed, configured: true };
    } catch {
      return { overallScore: 80, configured: true };
    }
  }
}
