import { Controller, Get, Post, Body, Put } from '@nestjs/common';
import { KnowledgeService, IngestDocumentInput, CompanyProfileData } from './knowledge.service';

@Controller('api/v1/knowledge')
export class KnowledgeController {
  constructor(private readonly knowledgeService: KnowledgeService) {}

  @Get('documents')
  getDocuments() {
    return { success: true, data: this.knowledgeService.getDocuments() };
  }

  @Post('ingest')
  ingestDocument(@Body() body: IngestDocumentInput) {
    const doc = this.knowledgeService.ingestDocument(body);
    return { success: true, data: doc };
  }

  @Get('company-profile')
  getCompanyProfile() {
    return { success: true, data: this.knowledgeService.getCompanyProfile() };
  }

  @Put('company-profile')
  updateCompanyProfile(@Body() body: Partial<CompanyProfileData>) {
    const updated = this.knowledgeService.updateCompanyProfile(body);
    return { success: true, data: updated };
  }

  @Get('experience-blocks')
  getExperienceBlocks() {
    return { success: true, data: this.knowledgeService.getExperienceBlocks() };
  }

  @Post('experience-blocks')
  addExperienceBlock(@Body() body: any) {
    const block = this.knowledgeService.addExperienceBlock(body);
    return { success: true, data: block };
  }
}
