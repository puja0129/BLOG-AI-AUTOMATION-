import { Injectable, Logger } from '@nestjs/common';
import { VisualType } from '../providers/image-provider.interface';

export interface PromptAgentInput {
  blogTopic: string;
  sectionTitle?: string;
  sectionContent?: string;
  isFeatured?: boolean;
  targetAudience?: string;
  brandIndustry?: string;
  geoContext?: string; // e.g. "Gujarat, India"
}

export interface PromptAgentOutput {
  shouldHaveImage: boolean;
  visualType: VisualType;
  finalPrompt: string;
  negativePrompt: string;
  aspectRatio: string;
  compositionGuidance: string;
  lightingGuidance: string;
  cameraPerspective?: string;
  reasoning: string;
}

@Injectable()
export class ImagePromptAgent {
  private readonly logger = new Logger(ImagePromptAgent.name);

  /**
   * Evaluates if section warrants an image and crafts an editorial-grade prompt
   */
  async planAndCraftPrompt(input: PromptAgentInput): Promise<PromptAgentOutput> {
    this.logger.log(`ImagePromptAgent analyzing: "${input.sectionTitle || input.blogTopic}"`);

    // 1. Determine if this section warrants an image (Req 52, 59)
    // Avoid cluttering every paragraph. Only place visuals where genuinely illustrative.
    const isHero = !!input.isFeatured;
    const titleLower = (input.sectionTitle || '').toLowerCase();
    const contentLower = (input.sectionContent || '').toLowerCase();

    const isTechnicalWorkflow =
      titleLower.includes('how') ||
      titleLower.includes('work') ||
      titleLower.includes('architecture') ||
      titleLower.includes('process') ||
      titleLower.includes('pipeline') ||
      titleLower.includes('step') ||
      titleLower.includes('flow') ||
      titleLower.includes('transaction');

    const isDataComparison =
      titleLower.includes('vs') ||
      titleLower.includes('comparison') ||
      titleLower.includes('benchmark') ||
      titleLower.includes('stat') ||
      titleLower.includes('growth') ||
      titleLower.includes('trend');

    // 2. Decide Visual Type (Req 52, 59)
    let visualType: VisualType = 'REAL_PHOTOGRAPH';
    if (isHero) {
      visualType = 'FEATURED_IMAGE';
    } else if (isTechnicalWorkflow) {
      visualType = 'DIAGRAM'; // Technical content prefers diagrams/flowcharts over stock photos
    } else if (isDataComparison) {
      visualType = 'CHART';
    } else if (titleLower.includes('step') || titleLower.includes('guide')) {
      visualType = 'STEP_BY_STEP';
    } else if (titleLower.includes('concept') || titleLower.includes('theory')) {
      visualType = 'CONCEPTUAL_IMAGE';
    } else {
      visualType = 'SECTION_IMAGE';
    }

    // 3. Formulate photorealistic, non-generic prompt (Req 55)
    // Avoids futuristic neon tropes, fake 3D objects, or plastic skin
    const location = input.geoContext || 'natural environment';
    const aspectRatio = isHero ? '1200:630' : '16:9';

    let finalPrompt = '';
    let composition = '';
    let lighting = '';
    let cameraPerspective = '';

    if (visualType === 'DIAGRAM' || (visualType as string) === 'TECHNICAL_ILLUSTRATION') {
      finalPrompt = `Clean, minimalist technical system diagram illustrating ${input.sectionTitle || input.blogTopic}. Editorial graphic design style in calm muted sage and warm taupe tones, crisp typography, intuitive node connections, clean white background, high contrast, professional publication standard, no clutter.`;
      composition = 'Balanced architectural flowchart with left-to-right process flow';
      lighting = 'Clean flat studio graphics';
    } else if (visualType === 'CHART' || (visualType as string) === 'COMPARISON_GRAPHIC') {
      finalPrompt = `Editorial infographic comparison layout presenting ${input.sectionTitle || input.blogTopic}. Clear data visualization with muted natural green and cream accents, precise label callouts, elegant modern typography, clean structured grid.`;
      composition = 'Side-by-side comparison cards with subtle divider lines';
      lighting = 'Clean digital vector illustration';
    } else {
      // Photorealistic visual
      finalPrompt = `Authentic editorial documentary photograph representing ${input.sectionTitle || input.blogTopic}. Setting: ${location}, showing genuine real-world details, natural textures, real human interaction without posed smiling, photographed in soft diffused afternoon daylight. Shot on 35mm lens, f/2.8 aperture, natural shallow depth of field.`;
      composition = 'Rule of thirds, eye-level cinematic framing with contextual background depth';
      lighting = 'Soft natural golden afternoon window light, no harsh neon reflections';
      cameraPerspective = 'Eye-level 35mm documentary focal length';
    }

    const negativePrompt =
      'deformed hands, extra fingers, cartoonish, plastic skin, CGI render, neon glow, excessive gradients, futuristic hologram, stock photo fake smiles, watermark, blurry, low resolution, distorted geometry';

    return {
      shouldHaveImage: true,
      visualType,
      finalPrompt,
      negativePrompt,
      aspectRatio,
      compositionGuidance: composition,
      lightingGuidance: lighting,
      cameraPerspective,
      reasoning: `Selected ${visualType} to best articulate "${input.sectionTitle || input.blogTopic}". Prioritizes clarity and editorial realism over generic stock tropes.`,
    };
  }
}
