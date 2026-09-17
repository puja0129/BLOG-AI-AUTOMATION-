import { Injectable, Logger } from '@nestjs/common';
import { AIProviderService } from '../../providers/ai-provider.service';

@Injectable()
export class EditorAgent {
  private readonly logger = new Logger(EditorAgent.name);

  constructor(private aiProvider: AIProviderService) {}

  async rewriteSection(
    section: string,
    instruction: string,
    context: string,
  ): Promise<string> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `You are an expert blog editor. Rewrite the given section following the instruction. 
Maintain the same information but improve quality. Return only the rewritten content, no explanations.`,
        },
        {
          role: 'user',
          content: `Context: ${context}\n\nInstruction: ${instruction}\n\nSection to rewrite:\n${section}`,
        },
      ],
      temperature: 0.6,
    });

    return result.content;
  }

  async improveReadability(content: string): Promise<string> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: 'You are an expert editor. Improve readability while keeping all information. Return only the improved content.',
        },
        {
          role: 'user',
          content: `Improve readability of:\n${content}`,
        },
      ],
      temperature: 0.5,
    });
    return result.content;
  }

  async addExample(section: string, topic: string): Promise<string> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: 'Add a specific, real-world example to the section. Return the section with the example integrated naturally.',
        },
        {
          role: 'user',
          content: `Topic: ${topic}\n\nSection:\n${section}`,
        },
      ],
      temperature: 0.7,
    });
    return result.content;
  }

  async humanize(content: string): Promise<string> {
    const result = await this.aiProvider.generate({
      messages: [
        {
          role: 'system',
          content: `Rewrite this content to sound more natural and human. 
- Vary sentence length
- Add conversational elements
- Include specific details
- Remove generic phrases
- Make it feel like a real person wrote it
Return only the rewritten content.`,
        },
        {
          role: 'user',
          content: content,
        },
      ],
      temperature: 0.8,
    });
    return result.content;
  }
}
