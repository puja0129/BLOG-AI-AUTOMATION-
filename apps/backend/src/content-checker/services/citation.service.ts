import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AIProviderService } from '../../ai/providers/ai-provider.service';

@Injectable()
export class CitationService {
  constructor(
    private prisma: PrismaService,
    private aiProvider: AIProviderService,
  ) {}

  async analyze(documentId: string, content: string) {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `Identify claims that may require citations and check existing citations. Return JSON:
{
  "claimsRequiringSources": ["claim text 1", "claim text 2"],
  "existingCitations": ["existing citation 1"],
  "missingCitations": ["claim without source 1"],
  "citationCoverage": 64,
  "sourceQuality": "medium"
}`,
        },
        {
          role: 'user',
          content: `Analyze citations in:\n${content.slice(0, 4000)}`,
        },
      ],
      responseFormat: 'json',
      temperature: 0.2,
    });

    try {
      const parsed = JSON.parse(result.content);

      // Save citation results
      await this.prisma.citationResult.deleteMany({ where: { documentId } });
      if (parsed.claimsRequiringSources?.length > 0) {
        await this.prisma.citationResult.createMany({
          data: parsed.claimsRequiringSources.map((claim: string) => ({
            documentId,
            claim,
            hasCitation: parsed.existingCitations?.some((c: string) =>
              c.toLowerCase().includes(claim.toLowerCase().slice(0, 30)),
            ),
            quality: parsed.sourceQuality,
          })),
        });
      }

      return parsed;
    } catch {
      return { citationCoverage: 50 };
    }
  }
}
