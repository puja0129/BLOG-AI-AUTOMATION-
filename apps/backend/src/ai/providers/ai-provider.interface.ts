export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIGenerateOptions {
  messages: AIMessage[];
  temperature?: number;
  maxTokens?: number;
  responseFormat?: 'text' | 'json';
  model?: string;
}

export interface AIGenerateResult {
  content: string;
  usage: {
    promptTokens: number;
    outputTokens: number;
    totalTokens: number;
  };
  model: string;
  provider: string;
  latencyMs: number;
}

export interface AIEmbedResult {
  embedding: number[];
  usage: {
    promptTokens: number;
    totalTokens: number;
  };
}

export interface AIProvider {
  readonly providerName: string;
  generate(options: AIGenerateOptions): Promise<AIGenerateResult>;
  embed(text: string): Promise<AIEmbedResult>;
}
