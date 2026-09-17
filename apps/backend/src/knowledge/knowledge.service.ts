import { Injectable, Logger } from '@nestjs/common';

export interface IngestDocumentInput {
  title: string;
  fileType: 'pdf' | 'docx' | 'txt' | 'url';
  contentOrUrl: string;
  websiteId?: string;
}

export interface CompanyProfileData {
  companyName: string;
  products: { name: string; description: string; pricing: string }[];
  services: string[];
  usps: string[];
  pricingModel: string;
  faqs: { question: string; answer: string }[];
}

@Injectable()
export class KnowledgeService {
  private readonly logger = new Logger(KnowledgeService.name);

  // In-memory knowledge store for demo & local development
  private documents: any[] = [
    {
      id: 'doc-1',
      title: 'Acme Enterprise Architecture Whitepaper.pdf',
      fileType: 'pdf',
      chunkCount: 24,
      sizeBytes: 1450000,
      createdAt: '2025-01-10',
    },
    {
      id: 'doc-2',
      title: 'Product Pricing & SLA Guidelines.docx',
      fileType: 'docx',
      chunkCount: 12,
      sizeBytes: 840000,
      createdAt: '2025-01-08',
    },
  ];

  private companyProfile: CompanyProfileData = {
    companyName: 'Acme Content Technologies',
    products: [
      { name: 'BlogAI Studio Pro', description: 'Autonomous multi-agent editorial intelligence platform.', pricing: '$99/mo' },
      { name: 'Content Checker Enterprise', description: 'Deep factual verification and AI cadence neutralizer.', pricing: '$199/mo' },
    ],
    services: ['Editorial Workflow Consulting', 'Automated Content Syndication', 'Semantic Entity Modeling'],
    usps: [
      'Zero generic AI filler — authentic human writing cadence',
      'Deterministic claim-level citations with source reliability weighting',
      'Smart licensed stock and custom diagram automation',
    ],
    pricingModel: 'Tiered subscription with per-website tenant isolation',
    faqs: [
      { question: 'Does BlogAI try to bypass AI detectors?', answer: 'No. The platform focuses on better, more useful human writing rather than detector evasion.' },
      { question: 'How are images sourced?', answer: 'The engine prioritizes existing media reuse and verified licensed stock before generating photorealistic visuals.' },
    ],
  };

  private experienceBlocks = [
    {
      id: 'exp-1',
      author: 'Elena Vance, Lead Architect',
      topic: 'Headless Next.js App Router Performance',
      experienceText: 'In our production deployment with 50,000 monthly visits, switching from client-side fetching to Next.js 14 Server Actions reduced Time to First Byte (TTFB) by 420ms.',
      verified: true,
    },
  ];

  async ingestDocument(input: IngestDocumentInput) {
    this.logger.log(`Ingesting knowledge document: "${input.title}" (${input.fileType})`);
    const doc = {
      id: `doc-${Date.now()}`,
      title: input.title,
      fileType: input.fileType,
      chunkCount: Math.floor(Math.random() * 15) + 5,
      sizeBytes: 520000,
      createdAt: new Date().toISOString().split('T')[0],
    };
    this.documents.push(doc);
    return doc;
  }

  getDocuments() {
    return this.documents;
  }

  getCompanyProfile() {
    return this.companyProfile;
  }

  updateCompanyProfile(data: Partial<CompanyProfileData>) {
    this.companyProfile = { ...this.companyProfile, ...data };
    return this.companyProfile;
  }

  getExperienceBlocks() {
    return this.experienceBlocks;
  }

  addExperienceBlock(block: any) {
    const newBlock = { id: `exp-${Date.now()}`, verified: true, ...block };
    this.experienceBlocks.push(newBlock);
    return newBlock;
  }
}
