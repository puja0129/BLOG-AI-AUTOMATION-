import { Controller, Post, Get, Body, Query, UseGuards } from '@nestjs/common';
import { ImageDecisionWorkflowService, WorkflowRequest } from './services/image-decision-workflow.service';
import { StockImageProvider } from './providers/stock-image.provider';
import { WebsiteMediaProvider } from './providers/website-media.provider';
import { GoogleSearchImageProvider } from './providers/google-search-image.provider';
import { ImageQualityCheckerService, QualityAnalysisInput } from './services/image-quality-checker.service';
import { ImagePromptAgent } from './agents/image-prompt.agent';

@Controller('api/v1/media')
export class MediaController {
  constructor(
    private readonly workflowService: ImageDecisionWorkflowService,
    private readonly stockProvider: StockImageProvider,
    private readonly websiteMediaProvider: WebsiteMediaProvider,
    private readonly googleProvider: GoogleSearchImageProvider,
    private readonly qualityChecker: ImageQualityCheckerService,
    private readonly promptAgent: ImagePromptAgent,
  ) {}

  @Post('decision-workflow')
  async runDecisionWorkflow(@Body() body: WorkflowRequest) {
    const result = await this.workflowService.executeDecision(body);
    return {
      success: true,
      data: result,
    };
  }

  @Post('search-licensed')
  async searchLicensed(@Body() body: { query: string; visualType?: any; limit?: number }) {
    const candidates = await this.stockProvider.search({
      query: body.query,
      visualType: body.visualType,
      limit: body.limit || 6,
    });
    return { success: true, data: candidates };
  }

  @Post('google-discovery')
  async googleDiscovery(@Body() body: { query: string; visualType?: any }) {
    // Enforces License Verification (Req 54)
    const candidates = await this.googleProvider.search({
      query: body.query,
      visualType: body.visualType,
    });
    return { success: true, data: candidates };
  }

  @Post('quality-check')
  async checkQuality(@Body() body: QualityAnalysisInput) {
    const result = await this.qualityChecker.checkQuality(body);
    return { success: true, data: result };
  }

  @Post('craft-prompt')
  async craftPrompt(@Body() body: any) {
    const result = await this.promptAgent.planAndCraftPrompt(body);
    return { success: true, data: result };
  }

  @Get('cost-metrics')
  getCostMetrics() {
    return {
      success: true,
      data: this.workflowService.getCostMetrics(),
    };
  }

  @Post('approve')
  approveImage(@Body() body: { mediaId: string; approvedBy?: string }) {
    return {
      success: true,
      message: `Media ${body.mediaId} approved for blog embedding.`,
      status: 'APPROVED',
    };
  }

  @Post('regenerate')
  async regenerateImage(@Body() body: WorkflowRequest) {
    const result = await this.workflowService.executeDecision({
      ...body,
      allowAiGeneration: true,
    });
    return {
      success: true,
      message: 'New visual variation synthesized.',
      data: result,
    };
  }
}
