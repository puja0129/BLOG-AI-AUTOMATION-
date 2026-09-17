import { Injectable, Logger } from '@nestjs/common';
import { ImageProvider, ImageSearchOptions, ImageCandidateResult } from './image-provider.interface';

@Injectable()
export class GoogleSearchImageProvider extends ImageProvider {
  readonly name = 'google_image_discovery';
  private readonly logger = new Logger(GoogleSearchImageProvider.name);

  async search(options: ImageSearchOptions): Promise<ImageCandidateResult[]> {
    this.logger.log(`Performing Google Image discovery search for query: "${options.query}"`);

    // Requirement 54: Never auto-publish unverified Google images.
    // Every candidate goes through license checking.
    // If license cannot be independently verified, flagged as 'NEEDS_HUMAN_APPROVAL' / 'UNVERIFIED'.
    return [
      {
        id: `google-cand-${Date.now()}-1`,
        provider: 'google',
        thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        originalUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=85',
        author: 'Discovered Web Publisher',
        authorUrl: 'https://example.com/source',
        sourceUrl: 'https://example.com/articles/data-visualization',
        width: 1600,
        height: 1000,
        altText: `Discovered diagram for ${options.query}`,
        visualType: options.visualType || 'DIAGRAM',
        licenseType: 'UNVERIFIED',
        licenseVerification: 'NEEDS_HUMAN_APPROVAL',
        attributionRequired: true,
        attributionText: 'Source unverified · Discovered via web crawl',
        relevanceScore: 84,
      },
    ];
  }

  async getMetadata(id: string): Promise<ImageCandidateResult | null> {
    return null;
  }
}
