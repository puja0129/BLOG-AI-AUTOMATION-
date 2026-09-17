import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  AIProvider,
  AIGenerateOptions,
  AIGenerateResult,
  AIEmbedResult,
} from './ai-provider.interface';

@Injectable()
export class GeminiProvider implements AIProvider {
  readonly providerName = 'gemini';
  private readonly logger = new Logger(GeminiProvider.name);
  private client: GoogleGenerativeAI;
  private model: string;

  constructor(private configService: ConfigService) {
    const apiKey = configService.get<string>('GEMINI_API_KEY');
    this.client = new GoogleGenerativeAI(
      apiKey && apiKey !== '...' ? apiKey : 'dummy-key-for-dev',
    );
    this.model = configService.get<string>('GEMINI_MODEL', 'gemini-1.5-pro');
  }

  async generate(options: AIGenerateOptions): Promise<AIGenerateResult> {
    const start = Date.now();
    const modelName = options.model || this.model;
    const genModel = this.client.getGenerativeModel({ model: modelName });

    const systemMessage = options.messages.find((m) => m.role === 'system');
    const userMessages = options.messages.filter((m) => m.role !== 'system');

    const chat = genModel.startChat({
      systemInstruction: systemMessage?.content,
      history: userMessages.slice(0, -1).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
    });

    const lastMessage = userMessages[userMessages.length - 1];
    const result = await chat.sendMessage(lastMessage?.content || '');
    const response = result.response;

    return {
      content: response.text(),
      usage: {
        promptTokens: response.usageMetadata?.promptTokenCount || 0,
        outputTokens: response.usageMetadata?.candidatesTokenCount || 0,
        totalTokens: response.usageMetadata?.totalTokenCount || 0,
      },
      model: modelName,
      provider: this.providerName,
      latencyMs: Date.now() - start,
    };
  }

  async embed(text: string): Promise<AIEmbedResult> {
    const model = this.client.getGenerativeModel({
      model: 'text-embedding-004',
    });
    const result = await model.embedContent(text);
    return {
      embedding: result.embedding.values,
      usage: { promptTokens: 0, totalTokens: 0 },
    };
  }
}
