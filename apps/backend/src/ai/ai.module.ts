import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OpenAIProvider } from './providers/openai.provider';
import { GeminiProvider } from './providers/gemini.provider';
import { AnthropicProvider } from './providers/anthropic.provider';
import { AIProviderService } from './providers/ai-provider.service';
import { ResearchAgent } from './agents/research/research.agent';
import { KeywordAgent } from './agents/keyword/keyword.agent';
import { OutlineAgent } from './agents/outline/outline.agent';
import { ContentAgent } from './agents/content/content.agent';
import { SeoAgent } from './agents/seo/seo.agent';
import { FactCheckerAgent } from './agents/fact-checker/fact-checker.agent';
import { AIDetectorAgent } from './agents/ai-detector/ai-detector.agent';
import { EditorAgent } from './agents/editor/editor.agent';
import { OptimizationAgent } from './agents/optimization/optimization.agent';
import { CompetitorAgent } from './agents/competitor/competitor.agent';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    OpenAIProvider,
    GeminiProvider,
    AnthropicProvider,
    AIProviderService,
    ResearchAgent,
    KeywordAgent,
    OutlineAgent,
    ContentAgent,
    SeoAgent,
    FactCheckerAgent,
    AIDetectorAgent,
    EditorAgent,
    OptimizationAgent,
    CompetitorAgent,
  ],
  exports: [
    AIProviderService,
    ResearchAgent,
    KeywordAgent,
    OutlineAgent,
    ContentAgent,
    SeoAgent,
    FactCheckerAgent,
    AIDetectorAgent,
    EditorAgent,
    OptimizationAgent,
    CompetitorAgent,
  ],
})
export class AIModule {}
