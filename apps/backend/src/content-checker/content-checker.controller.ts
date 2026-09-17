import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Version,
  Request,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiConsumes,
} from '@nestjs/swagger';
import { ContentCheckerService } from './content-checker.service';
import { AnalyzeContentDto } from './dto/analyze-content.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('content-checker')
@Controller({ path: 'content-checker', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ContentCheckerController {
  constructor(private readonly service: ContentCheckerService) {}

  @Post('analyze')
  @ApiOperation({ summary: 'Submit content for full analysis' })
  analyze(@Body() dto: AnalyzeContentDto, @CurrentUser('id') userId: string) {
    return this.service.submitForAnalysis(userId, dto);
  }

  @Post(':id/ai-analysis')
  @ApiOperation({ summary: 'Run AI pattern detection' })
  aiAnalysis(@Param('id') id: string) {
    return this.service.runAIAnalysis(id);
  }

  @Post(':id/seo-analysis')
  @ApiOperation({ summary: 'Run SEO analysis' })
  seoAnalysis(@Param('id') id: string) {
    return this.service.runSeoAnalysis(id);
  }

  @Post(':id/fact-check')
  @ApiOperation({ summary: 'Run fact checking' })
  factCheck(@Param('id') id: string) {
    return this.service.runFactCheck(id);
  }

  @Post(':id/similarity')
  @ApiOperation({ summary: 'Check for similar content' })
  similarity(@Param('id') id: string) {
    return this.service.runSimilarityCheck(id);
  }

  @Post(':id/brand-check')
  @ApiOperation({ summary: 'Check against brand voice guidelines' })
  brandCheck(@Param('id') id: string) {
    return this.service.runBrandVoiceCheck(id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get analysis result by ID' })
  getAnalysis(@Param('id') id: string) {
    return this.service.getAnalysis(id);
  }

  @Get(':id/report')
  @ApiOperation({ summary: 'Get full report' })
  getReport(@Param('id') id: string) {
    return this.service.getFullReport(id);
  }

  @Post(':id/rewrite')
  @ApiOperation({ summary: 'Rewrite a section based on suggestion' })
  rewrite(
    @Param('id') id: string,
    @Body() body: { section: string; instruction: string },
  ) {
    return this.service.rewriteSection(id, body.section, body.instruction);
  }

  @Post(':id/export')
  @ApiOperation({ summary: 'Export report as PDF/JSON' })
  export(@Param('id') id: string, @Body() body: { format: 'pdf' | 'json' }) {
    return this.service.exportReport(id, body.format);
  }

  @Get('projects/list')
  @ApiOperation({ summary: 'List user content checker projects' })
  listProjects(@CurrentUser('id') userId: string) {
    return this.service.listProjects(userId);
  }
}
