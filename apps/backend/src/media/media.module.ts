import { Module } from '@nestjs/common';
import { MediaController } from './media.controller';
import { StockImageProvider } from './providers/stock-image.provider';
import { WebsiteMediaProvider } from './providers/website-media.provider';
import { GoogleSearchImageProvider } from './providers/google-search-image.provider';
import { AIImageProvider } from './providers/ai-image.provider';
import { ImagePromptAgent } from './agents/image-prompt.agent';
import { ImageQualityCheckerService } from './services/image-quality-checker.service';
import { ImageOptimizationService } from './services/image-optimization.service';
import { ImageDecisionWorkflowService } from './services/image-decision-workflow.service';

@Module({
  controllers: [MediaController],
  providers: [
    StockImageProvider,
    WebsiteMediaProvider,
    GoogleSearchImageProvider,
    AIImageProvider,
    ImagePromptAgent,
    ImageQualityCheckerService,
    ImageOptimizationService,
    ImageDecisionWorkflowService,
  ],
  exports: [
    ImageDecisionWorkflowService,
    ImagePromptAgent,
    ImageQualityCheckerService,
    ImageOptimizationService,
  ],
})
export class MediaModule {}
