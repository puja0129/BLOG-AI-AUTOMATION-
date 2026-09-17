import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import {
  AIProvider,
  AIGenerateOptions,
  AIGenerateResult,
  AIEmbedResult,
} from './ai-provider.interface';

@Injectable()
export class OpenAIProvider implements AIProvider {
  readonly providerName = 'openai';
  private readonly logger = new Logger(OpenAIProvider.name);
  private client: OpenAI;
  private model: string;

  constructor(private configService: ConfigService) {
    const apiKey = configService.get<string>('OPENAI_API_KEY');
    this.client = new OpenAI({
      apiKey: apiKey && apiKey !== 'sk-...' ? apiKey : 'dummy-key-for-dev',
    });
    this.model = configService.get<string>('OPENAI_MODEL', 'gpt-4o');
  }

  async generate(options: AIGenerateOptions): Promise<AIGenerateResult> {
    const start = Date.now();
    const model = options.model || this.model;

    const response = await this.client.chat.completions.create({
      model,
      messages: options.messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 4096,
      response_format:
        options.responseFormat === 'json'
          ? { type: 'json_object' }
          : { type: 'text' },
    });

    const choice = response.choices[0];
    return {
      content: choice.message.content || '',
      usage: {
        promptTokens: response.usage?.prompt_tokens || 0,
        outputTokens: response.usage?.completion_tokens || 0,
        totalTokens: response.usage?.total_tokens || 0,
      },
      model,
      provider: this.providerName,
      latencyMs: Date.now() - start,
    };
  }

  async embed(text: string): Promise<AIEmbedResult> {
    const response = await this.client.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    });
    return {
      embedding: response.data[0].embedding,
      usage: {
        promptTokens: response.usage.prompt_tokens,
        totalTokens: response.usage.total_tokens,
      },
    };
  }
}
