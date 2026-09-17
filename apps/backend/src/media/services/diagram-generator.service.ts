import { Injectable, Logger } from '@nestjs/common';

export interface DiagramRequest {
  type: 'ARCHITECTURE' | 'WORKFLOW' | 'PROCESS' | 'DECISION_TREE' | 'TIMELINE';
  title: string;
  stepsOrNodes: { id: string; label: string; connectsTo?: string[] }[];
}

export interface GeneratedDiagram {
  diagramType: string;
  title: string;
  mermaidSyntax: string;
  svgMarkupSample: string;
}

@Injectable()
export class DiagramGeneratorService {
  private readonly logger = new Logger(DiagramGeneratorService.name);

  /**
   * Synthesizes deterministic Mermaid diagrams from structured data (Req 44)
   */
  generateDiagram(req: DiagramRequest): GeneratedDiagram {
    this.logger.log(`Synthesizing structured ${req.type} diagram for: "${req.title}"`);

    let mermaidSyntax = '';

    if (req.type === 'WORKFLOW' || req.type === 'PROCESS') {
      mermaidSyntax = `graph TD\n  classDef sage fill:#A4B59A,stroke:#263126,stroke-width:1px,color:#263126;\n  classDef cream fill:#E6E2D4,stroke:#B5B09A,stroke-width:1px,color:#263126;\n`;
      req.stepsOrNodes.forEach((node, i) => {
        mermaidSyntax += `  ${node.id}["${node.label}"]:::${i % 2 === 0 ? 'sage' : 'cream'}\n`;
        if (node.connectsTo) {
          node.connectsTo.forEach((target) => {
            mermaidSyntax += `  ${node.id} --> ${target}\n`;
          });
        }
      });
    } else if (req.type === 'DECISION_TREE') {
      mermaidSyntax = `flowchart TD\n  Start["${req.title}"] --> Check{"Validation Gate"}\n  Check -->|Pass| Proceed["Publish Live"]\n  Check -->|Fail| Review["Human Review"]\n`;
    } else {
      mermaidSyntax = `graph LR\n  Client["Client Request"] --> Gateway["API Gateway"]\n  Gateway --> Queue["BullMQ Queue"]\n  Queue --> Worker["Worker Agent"]\n`;
    }

    return {
      diagramType: req.type,
      title: req.title,
      mermaidSyntax: mermaidSyntax.trim(),
      svgMarkupSample: `<svg width="600" height="240" viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#F7F5F0"/><text x="20" y="30" fill="#263126" font-family="Inter, sans-serif" font-weight="bold" font-size="14">${req.title}</text><rect x="40" y="70" width="140" height="60" rx="8" fill="#A4B59A"/><text x="60" y="105" fill="#263126" font-size="12">${req.stepsOrNodes[0]?.label || 'Start'}</text><line x1="180" y1="100" x2="260" y2="100" stroke="#263126" stroke-width="2"/><polygon points="260,95 270,100 260,105" fill="#263126"/><rect x="270" y="70" width="140" height="60" rx="8" fill="#E6E2D4"/><text x="290" y="105" fill="#263126" font-size="12">${req.stepsOrNodes[1]?.label || 'Process'}</text></svg>`,
    };
  }
}
