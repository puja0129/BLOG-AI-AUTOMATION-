import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../common/prisma/prisma.service';
import { OpenAIProvider } from './openai.provider';
import { GeminiProvider } from './gemini.provider';
import { AnthropicProvider } from './anthropic.provider';
import {
  AIProvider,
  AIGenerateOptions,
  AIGenerateResult,
  AIEmbedResult,
} from './ai-provider.interface';

@Injectable()
export class AIProviderService {
  private readonly logger = new Logger(AIProviderService.name);
  private providers: Map<string, AIProvider>;
  private defaultProvider: string;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
    private openaiProvider: OpenAIProvider,
    private geminiProvider: GeminiProvider,
    private anthropicProvider: AnthropicProvider,
  ) {
    this.providers = new Map<string, AIProvider>([
      ['openai', openaiProvider],
      ['gemini', geminiProvider],
      ['anthropic', anthropicProvider],
    ]);
    this.defaultProvider = configService.get<string>('DEFAULT_AI_PROVIDER', 'openai');
  }

  getProvider(providerName?: string): AIProvider {
    const name = providerName || this.defaultProvider;
    const provider = this.providers.get(name);
    if (!provider) {
      throw new BadRequestException(`AI provider '${name}' not found`);
    }
    return provider;
  }

  async generate(
    options: AIGenerateOptions,
    providerName?: string,
    userId?: string,
  ): Promise<AIGenerateResult> {
    const provider = this.getProvider(providerName);
    const result = await provider.generate(options);

    // Log AI usage
    if (userId) {
      await this.logUsage(userId, result, 'generate').catch((e) =>
        this.logger.error('Failed to log AI usage', e),
      );
    }

    return result;
  }

  async embed(text: string, providerName?: string): Promise<AIEmbedResult> {
    // Always prefer OpenAI for embeddings (consistent 1536-dim vectors)
    const embedProvider = this.providers.get('openai') || this.getProvider(providerName);
    return embedProvider.embed(text);
  }

  private async logUsage(
    userId: string,
    result: AIGenerateResult,
    operation: string,
  ) {
    await this.prisma.aIUsageLog.create({
      data: {
        userId,
        provider: result.provider.toUpperCase() as any,
        model: result.model,
        operation,
        promptTokens: result.usage.promptTokens,
        outputTokens: result.usage.outputTokens,
        totalTokens: result.usage.totalTokens,
        latencyMs: result.latencyMs,
        success: true,
      },
    });
  }
}
