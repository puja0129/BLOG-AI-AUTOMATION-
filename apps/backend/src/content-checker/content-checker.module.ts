import { Module } from '@nestjs/common';
import { ContentCheckerController } from './content-checker.controller';
import { ContentCheckerService } from './content-checker.service';
import { ContentQualityService } from './services/content-quality.service';
import { BrandVoiceService } from './services/brand-voice.service';
import { SimilarityService } from './services/similarity.service';
import { CitationService } from './services/citation.service';
import { IssueDetectionService } from './services/issue-detection.service';
import { QueuesModule } from '../queues/queues.module';

@Module({
  imports: [QueuesModule],
  controllers: [ContentCheckerController],
  providers: [
    ContentCheckerService,
    ContentQualityService,
    BrandVoiceService,
    SimilarityService,
    CitationService,
    IssueDetectionService,
  ],
  exports: [ContentCheckerService],
})
export class ContentCheckerModule {}
