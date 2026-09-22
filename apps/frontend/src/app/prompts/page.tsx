'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface PromptTemplateData {
  id: string;
  name: string;
  slug: string;
  currentVersion: number;
  versions: {
    version: number;
    active: boolean;
    date: string;
    author: string;
    text: string;
    changelog: string;
  }[];
}

const mockPrompts: PromptTemplateData[] = [
  {
    id: 'pr-1',
    name: 'Writing Prompt (Long-Form Drafter)',
    slug: 'writing',
    currentVersion: 3,
    versions: [
      {
        version: 3,
        active: true,
        date: 'Jan 14, 2025',
        author: 'Sarah Jenkins',
        changelog: 'Added strict rules against generic transitions (e.g. delve, testament, game-changer)',
        text: `You are an elite editorial content writer for [BrandName]. Write a calm, deeply researched 2,500-word article following the provided outline.

Rules:
1. Never use generic corporate buzzwords ("delve", "testament", "tapestry", "game-changer").
2. Write concise, declarative sentences with active verbs.
3. Every factual claim must be backed by a verifiable source or statistic.
4. Adopt the specified tone: [BrandTone].`,
      },
      {
        version: 2,
        active: false,
        date: 'Dec 18, 2024',
        author: 'David Mercer',
        changelog: 'Integrated E-E-A-T guidelines into system prompt',
        text: `Write an authoritative blog post on the topic following E-E-A-T principles. Include author perspective and examples.`,
      },
      {
        version: 1,
        active: false,
        date: 'Nov 02, 2024',
        author: 'System Initializer',
        changelog: 'Initial baseline draft prompt',
        text: `Write a blog post about [Topic] with good SEO optimization.`,
      },
    ],
  },
  {
    id: 'pr-2',
    name: 'Smart Image Prompt Agent',
    slug: 'image',
    currentVersion: 2,
    versions: [
      {
        version: 2,
        active: true,
        date: 'Jan 12, 2025',
        author: 'Elena Vance',
        changelog: 'Enforced natural lighting, camera perspective, and technical diagram preference',
        text: `Analyze section context. Determine optimal visual type:
- If technical process/flow -> craft clean minimalist diagram
- If documentary -> craft 35mm photograph with natural diffused daylight, real textures, no fake smiling CGI
- Never use futuristic neon holograms or fake 3D objects`,
      },
      {
        version: 1,
        active: false,
        date: 'Dec 05, 2024',
        author: 'David Mercer',
        changelog: 'Initial DALL-E prompt',
        text: `Create an image illustrating [Topic] for a blog post.`,
      },
    ],
  },
  {
    id: 'pr-3',
    name: 'Fact Checker & Verification Prompt',
    slug: 'fact_check',
    currentVersion: 2,
    versions: [
      {
        version: 2,
        active: true,
        date: 'Jan 08, 2025',
        author: 'Sarah Jenkins',
        changelog: 'Extract individual numeric claims and verify against registry',
        text: `Extract all statistical and empirical claims from the text. Cross-check each claim against verified research benchmarks. Assign confidence score (0-100).`,
      },
    ],
  },
];

export default function PromptManagerPage() {
  const [prompts, setPrompts] = useState<PromptTemplateData[]>(mockPrompts);
  const [selectedPrompt, setSelectedPrompt] = useState<PromptTemplateData>(mockPrompts[0]);
  const [selectedVersion, setSelectedVersion] = useState<number>(mockPrompts[0].currentVersion);
  const [saved, setSaved] = useState(false);

  const activeVersionData = selectedPrompt.versions.find((v) => v.version === selectedVersion) || selectedPrompt.versions[0];

  const handleRollback = (verNum: number) => {
    alert(`Rolled back ${selectedPrompt.name} to Version ${verNum}. Now live across all workers.`);
    setSelectedVersion(verNum);
  };

  return (
    <DashboardLayout
      title="Prompt Management"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary btn-sm" onClick={() => alert('Publishing new prompt version...')}>
            + Deploy New Prompt Version
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Prompt Engineering & Version Control</h1>
        <p className="page-subtitle">
          Manage system prompts across all 10 worker agents, track historical revisions (V1, V2, V3), and execute 1-click rollbacks.
        </p>
      </div>

      <div className="master-detail-split" style={{ alignItems: 'start' }}>
        {/* Left: Prompt Templates List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px 0' }}>
            System Prompt Registry
          </h3>

          {prompts.map((p) => (
            <div
              key={p.id}
              className="card"
              onClick={() => {
                setSelectedPrompt(p);
                setSelectedVersion(p.currentVersion);
              }}
              style={{
                cursor: 'pointer',
                padding: 'var(--space-4) var(--space-5)',
                border: selectedPrompt.id === p.id ? '2px solid var(--color-sage-primary)' : '1px solid var(--color-border)',
                background: selectedPrompt.id === p.id ? 'var(--color-cream-warm)' : 'var(--surface-card)',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{p.name}</h4>
                <span className="badge badge-sage">V{p.currentVersion} Active</span>
              </div>
              <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                {p.versions.length} revisions tracked
              </span>
            </div>
          ))}
        </div>

        {/* Right: Version Viewer & Rollback */}
        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 12 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>
                  {selectedPrompt.name}
                </h2>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                  Viewing Version {activeVersionData.version} · Edited {activeVersionData.date} by {activeVersionData.author}
                </span>
              </div>

              {activeVersionData.version !== selectedPrompt.currentVersion && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleRollback(activeVersionData.version)}
                >
                  ⟲ Rollback to V{activeVersionData.version}
                </button>
              )}
            </div>

            {/* Version Selector Tabs */}
            <div className="tabs" style={{ margin: '0 0 var(--space-4) 0', flexWrap: 'wrap', gap: 6 }}>
              {selectedPrompt.versions.map((v) => (
                <button
                  key={v.version}
                  className={`tab ${selectedVersion === v.version ? 'active' : ''}`}
                  onClick={() => setSelectedVersion(v.version)}
                >
                  Version {v.version} {v.active ? '(Active)' : ''}
                </button>
              ))}
            </div>

            <div style={{ background: 'var(--color-warning-bg)', padding: '10px 14px', borderRadius: 'var(--radius-sm)', marginBottom: 14, fontSize: 12 }}>
              <strong>Changelog:</strong> {activeVersionData.changelog}
            </div>

            <div>
              <label className="label">Prompt Instructions</label>
              <textarea
                className="textarea"
                rows={14}
                style={{ fontFamily: 'monospace', fontSize: 13, lineHeight: 1.6, width: '100%' }}
                value={activeVersionData.text}
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
