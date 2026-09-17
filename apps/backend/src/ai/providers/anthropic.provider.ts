import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic from '@anthropic-ai/sdk';
import {
  AIProvider,
  AIGenerateOptions,
  AIGenerateResult,
  AIEmbedResult,
} from './ai-provider.interface';

@Injectable()
export class AnthropicProvider implements AIProvider {
  readonly providerName = 'anthropic';
  private readonly logger = new Logger(AnthropicProvider.name);
  private client: Anthropic;
  private model: string;

  constructor(private configService: ConfigService) {
    const apiKey = configService.get<string>('ANTHROPIC_API_KEY');
    this.client = new Anthropic({
      apiKey: apiKey && apiKey !== 'sk-ant-...' ? apiKey : 'dummy-key-for-dev',
    });
    this.model = configService.get<string>(
      'ANTHROPIC_MODEL',
      'claude-3-5-sonnet-20241022',
    );
  }

  async generate(options: AIGenerateOptions): Promise<AIGenerateResult> {
    const start = Date.now();
    const model = options.model || this.model;
    const systemMessage = options.messages.find((m) => m.role === 'system');
    const otherMessages = options.messages.filter((m) => m.role !== 'system');

    const response = await this.client.messages.create({
      model,
      max_tokens: options.maxTokens ?? 4096,
      system: systemMessage?.content,
      messages: otherMessages.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const content =
      response.content[0].type === 'text' ? response.content[0].text : '';

    return {
      content,
      usage: {
        promptTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
        totalTokens: response.usage.input_tokens + response.usage.output_tokens,
      },
      model,
      provider: this.providerName,
      latencyMs: Date.now() - start,
    };
  }

  async embed(_text: string): Promise<AIEmbedResult> {
    // Anthropic does not provide embeddings — fallback to zeros for now
    this.logger.warn('Anthropic does not support embeddings. Use OpenAI or Gemini for embedding tasks.');
    return {
      embedding: new Array(1536).fill(0),
      usage: { promptTokens: 0, totalTokens: 0 },
    };
  }
}
