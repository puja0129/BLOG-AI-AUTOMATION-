import {
  IsString,
  IsOptional,
  IsUrl,
  MaxLength,
  MinLength,
  IsObject,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AnalyzeContentDto {
  @ApiProperty({ description: 'The blog content to analyze' })
  @IsString()
  @MinLength(100)
  content: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ enum: ['paste', 'file', 'url'], default: 'paste' })
  @IsOptional()
  @IsString()
  sourceType?: 'paste' | 'file' | 'url';

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  sourceUrl?: string;

  @ApiPropertyOptional({
    description: 'Primary keyword for SEO analysis',
  })
  @IsOptional()
  @IsString()
  primaryKeyword?: string;

  @ApiPropertyOptional({
    description: 'Analysis options',
    example: { runAI: true, runSeo: true, runFacts: true, runSimilarity: true },
  })
  @IsOptional()
  @IsObject()
  options?: {
    runAI?: boolean;
    runSeo?: boolean;
    runFacts?: boolean;
    runSimilarity?: boolean;
    runBrandVoice?: boolean;
    runQuality?: boolean;
    runCitations?: boolean;
  };
}
