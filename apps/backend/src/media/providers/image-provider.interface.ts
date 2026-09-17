export type VisualType =
  | 'FEATURED_IMAGE'
  | 'SECTION_IMAGE'
  | 'PRODUCT_IMAGE'
  | 'REAL_PHOTOGRAPH'
  | 'ILLUSTRATION'
  | 'INFOGRAPHIC'
  | 'DIAGRAM'
  | 'CHART'
  | 'SCREENSHOT'
  | 'TECHNICAL_ILLUSTRATION'
  | 'CONCEPTUAL_IMAGE'
  | 'COMPARISON_GRAPHIC'
  | 'STEP_BY_STEP';

export type LicenseType =
  | 'PUBLIC_DOMAIN_CC0'
  | 'COMMERCIAL_FREE'
  | 'COMMERCIAL_ATTRIBUTION_REQUIRED'
  | 'EDITORIAL_ONLY'
  | 'OWNED'
  | 'UNVERIFIED';

export type LicenseVerificationStatus =
  | 'VERIFIED'
  | 'UNVERIFIED'
  | 'RESTRICTED'
  | 'NEEDS_HUMAN_APPROVAL';

export interface ImageCandidateResult {
  id: string;
  provider: 'unsplash' | 'pexels' | 'website_media' | 'google' | 'openai' | 'custom';
  thumbnailUrl: string;
  originalUrl: string;
  downloadUrl?: string;
  author?: string;
  authorUrl?: string;
  width: number;
  height: number;
  fileSize?: number;
  altText: string;
  caption?: string;
  visualType: VisualType;
  licenseType: LicenseType;
  licenseVerification: LicenseVerificationStatus;
  attributionRequired: boolean;
  attributionText?: string;
  relevanceScore: number;
  qualityScore?: number;
  realismScore?: number;
  sourceUrl?: string;
}

export interface ImageSearchOptions {
  query: string;
  visualType?: VisualType;
  orientation?: 'landscape' | 'portrait' | 'square';
  minWidth?: number;
  minHeight?: number;
  limit?: number;
  licenseFilter?: 'commercial_only' | 'all';
}

export abstract class ImageProvider {
  abstract readonly name: string;
  abstract search(options: ImageSearchOptions): Promise<ImageCandidateResult[]>;
  abstract getMetadata(id: string): Promise<ImageCandidateResult | null>;
}
