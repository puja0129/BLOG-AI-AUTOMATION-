'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface ContentBriefData {
  id: string;
  topic: string;
  primaryKeyword: string;
  searchIntent: 'Technical Deep-Dive' | 'Commercial Investigation' | 'How-To Tutorial' | 'Architecture Comparison';
  targetAudience: string;
  toneOfVoice: string;
  estimatedWordCount: number;
  entities: string[];
  competitorGaps: string[];
  sourcesRequired: { title: string; minReliability: number; type: string }[];
  visualPlan: { type: string; prompt: string; placement: string }[];
  outline: { section: string; level: string; coreAngle: string; gainPoints: string }[];
}

const SAMPLE_BRIEFS: ContentBriefData[] = [
  {
    id: 'brief-1',
    topic: 'Edge Caching vs Origin Invalidation at Scale',
    primaryKeyword: 'edge caching architecture',
    searchIntent: 'Technical Deep-Dive',
    targetAudience: 'Senior Infrastructure Engineers, Backend Architects, SREs',
    toneOfVoice: 'Pragmatic, peer-to-peer engineering discussion. Zero corporate fluff.',
    estimatedWordCount: 1800,
    entities: ['Redis Cluster', 'XFetch Algorithm', 'Cloudflare Workers', 'Cache Stampede', 'p99 Latency'],
    competitorGaps: [
      'Top 3 Google SERP competitors only discuss basic TTL settings, ignoring concurrency surges.',
      'No competitor details probabilistic early expiration (XFetch algorithm).',
      'Missing real telemetry metrics comparing stale-while-revalidate vs distributed mutex locking.',
    ],
    sourcesRequired: [
      { title: 'Redis Official Distributed Locks Documentation', minReliability: 95, type: 'Official Docs' },
      { title: 'High Performance Browser Networking (O\'Reilly)', minReliability: 90, type: 'Peer Review' },
      { title: 'Internal Company Telemetry Benchmark', minReliability: 85, type: 'Internal Data' },
    ],
    visualPlan: [
      { type: 'Mermaid Flowchart', prompt: 'Thundering herd cache stampede vs XFetch probabilistic background warm-up sequence', placement: 'After Section 2' },
      { type: 'Data Table', prompt: 'Origin CPU utilization comparison across 4 caching strategies', placement: 'Under Benchmark section' },
    ],
    outline: [
      { section: 'The Reality of Edge Caching at Scale', level: 'H2', coreAngle: 'Why standard TTLs fail under sudden traffic spikes', gainPoints: 'Deconstruct origin database load spike math' },
      { section: 'Cache Stampedes: When 10,000 Requests Hit Simultaneously', level: 'H2', coreAngle: 'Mechanics of catastrophic cache key expiration', gainPoints: 'Concrete scenario with 2,500 req/sec benchmark' },
      { section: 'Probabilistic Early Expiration (XFetch Algorithm)', level: 'H2', coreAngle: 'Mathematical solution to cache pre-warming', gainPoints: 'Beta coefficient formula and production telemetry' },
      { section: 'Key Architectural Decisions & Zero-Downtime Purging', level: 'H2', coreAngle: 'Versioned cache keys vs destructive global purges', gainPoints: 'Blue/green cache deployment protocol' },
    ],
  },
  {
    id: 'brief-2',
    topic: 'PostgreSQL Partitioning for High-Velocity Audit Logs',
    primaryKeyword: 'postgres table partitioning guide',
    searchIntent: 'How-To Tutorial',
    targetAudience: 'Data Engineers, Lead Developers handling compliance logs',
    toneOfVoice: 'Step-by-step authoritative walkthrough with battle-tested DDL examples.',
    estimatedWordCount: 2200,
    entities: ['Declarative Partitioning', 'pg_partman', 'Logical Replication', 'Index Bloat', 'Vacuum'],
    competitorGaps: [
      'Competitors show simple CREATE TABLE syntax but omit migration strategies for existing 50GB tables.',
      'Zero mention of vacuum lock overhead during partition detach.',
    ],
    sourcesRequired: [
      { title: 'PostgreSQL 16 Documentation - Table Partitioning', minReliability: 95, type: 'Official Docs' },
    ],
    visualPlan: [
      { type: 'Architecture Diagram', prompt: 'Range partition hierarchy showing parent table and monthly leaf tables', placement: 'Introductory diagram' },
    ],
    outline: [
      { section: 'Why Unpartitioned 50GB Audit Tables Freeze Your Database', level: 'H2', coreAngle: 'B-tree index bloat and sequential scan degradation', gainPoints: 'Explain 800ms vs 12ms query execution cliff' },
      { section: 'Declarative Range Partitioning Step-by-Step', level: 'H2', coreAngle: 'DDL scripts and monthly partition bounds', gainPoints: 'Provide production-ready SQL snippets' },
      { section: 'Migrating Millions of Live Rows Without Write Downtime', level: 'H2', coreAngle: 'Dual-write trigger and background batching script', gainPoints: 'Safe lock acquisition timeout technique' },
    ],
  },
];

export default function ContentBriefPage() {
  const [briefs, setBriefs] = useState<ContentBriefData[]>(SAMPLE_BRIEFS);
  const [selectedBrief, setSelectedBrief] = useState<ContentBriefData>(SAMPLE_BRIEFS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // New Brief Input Form
  const [newTopic, setNewTopic] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [newAudience, setNewAudience] = useState('Senior Engineers & Architects');
  const [newIntent, setNewIntent] = useState<ContentBriefData['searchIntent']>('Technical Deep-Dive');

  const handleGenerateBrief = () => {
    if (!newTopic.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      const generated: ContentBriefData = {
        id: `brief-${Date.now()}`,
        topic: newTopic,
        primaryKeyword: newKeyword || newTopic.toLowerCase(),
        searchIntent: newIntent,
        targetAudience: newAudience,
        toneOfVoice: 'Knowledgeable, direct human engineer explaining to a peer. No AI filler.',
        estimatedWordCount: 1650,
        entities: [newTopic, 'Architecture Best Practices', 'Performance Metrics', 'Failure Modes'],
        competitorGaps: [
          'Competitors rely on superficial summaries without code or concrete numbers.',
          'Missing verifiable real-world case study or incident lessons.',
        ],
        sourcesRequired: [
          { title: 'Primary Architecture Reference & Standards', minReliability: 92, type: 'Official Spec' },
          { title: 'Company Experience Vault', minReliability: 88, type: 'Internal Data' },
        ],
        visualPlan: [
          { type: 'Mermaid Diagram', prompt: `Core workflow architecture for ${newTopic}`, placement: 'Section 2' },
        ],
        outline: [
          { section: `The Problem with Conventional Approaches to ${newTopic}`, level: 'H2', coreAngle: 'Direct diagnosis of common pitfalls', gainPoints: 'Concrete real-world anti-pattern' },
          { section: 'Core Architecture Mechanics & Nuances', level: 'H2', coreAngle: 'Under-the-hood explanation of how it functions', gainPoints: 'Detailed step-by-step breakdown' },
          { section: 'Implementation Strategy & Lessons Learned', level: 'H2', coreAngle: 'Field-tested recommendations and gotchas', gainPoints: 'Checklist of edge cases to avoid' },
        ],
      };
      setBriefs([generated, ...briefs]);
      setSelectedBrief(generated);
      setIsGenerating(false);
      setNewTopic('');
      setNewKeyword('');
    }, 1000);
  };

  const getMarkdownBrief = (b: ContentBriefData) => {
    return `# Content Intelligence Brief: ${b.topic}
**Primary Keyword:** ${b.primaryKeyword}
**Search Intent:** ${b.searchIntent}
**Target Audience:** ${b.targetAudience}
**Target Word Count:** ~${b.estimatedWordCount} words
**Tone of Voice:** ${b.toneOfVoice}

---

## 1. Information Gain & Competitor Gaps
*The article MUST cover these gaps to outrank generic SERP content:*
${b.competitorGaps.map(g => `- ${g}`).join('\n')}

---

## 2. Core Entities to Integrate
${b.entities.map(e => `- \`${e}\``).join('\n')}

---

## 3. Required Citations & Reliability Thresholds
${b.sourcesRequired.map(s => `- **${s.title}** (Min Reliability: ${s.minReliability}/100, Type: ${s.type})`).join('\n')}

---

## 4. Visual Assets & Diagrams
${b.visualPlan.map(v => `- **${v.type}** (${v.placement}): ${v.prompt}`).join('\n')}

---

## 5. Dynamic Intent-Driven Outline
${b.outline.map(o => `### [${o.level}] ${o.section}\n- **Core Angle:** ${o.coreAngle}\n- **Information Gain Value:** ${o.gainPoints}\n`).join('\n')}
`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(getMarkdownBrief(selectedBrief));
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  return (
    <DashboardLayout
      title="Content Brief Generator & Exporter"
      actions={
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowExportModal(true)}
          >
            📋 Export Brief
          </button>
          <a
            href="/editor"
            className="btn btn-primary btn-sm"
            style={{ textDecoration: 'none' }}
          >
            ✦ Write in Editor &rarr;
          </a>
        </div>
      }
    >
      {/* Toast */}
      {copiedNotification && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 2000,
          background: 'var(--color-text-primary)', color: '#FFFFFF',
          padding: '10px 18px', borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)', fontSize: 13,
        }}>
          ✓ Brief copied to clipboard in Markdown format!
        </div>
      )}

      {/* Top Creation Bar */}
      <div className="card" style={{ padding: 'var(--space-5)', marginBottom: 'var(--space-6)' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
          Generate New Intent-Driven Content Brief
        </div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
          Automatically extracts search intent, identifies competitor content gaps, maps semantic entities, and generates claim citation requirements.
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'flex-end' }}>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Article Topic / Working Title</label>
            <input
              type="text"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              placeholder="e.g. Modern Database Sharding Patterns for Multi-Tenant SaaS"
              className="input"
              style={{ width: '100%', padding: '8px 12px', fontSize: 12 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Target Keyword</label>
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="e.g. multi-tenant sharding"
              className="input"
              style={{ width: '100%', padding: '8px 12px', fontSize: 12 }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Search Intent</label>
            <select
              value={newIntent}
              onChange={(e) => setNewIntent(e.target.value as any)}
              className="input"
              style={{ width: '100%', padding: '8px 12px', fontSize: 12 }}
            >
              <option value="Technical Deep-Dive">Technical Deep-Dive</option>
              <option value="How-To Tutorial">How-To Tutorial</option>
              <option value="Architecture Comparison">Architecture Comparison</option>
              <option value="Commercial Investigation">Commercial Investigation</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Target Audience</label>
            <input
              type="text"
              value={newAudience}
              onChange={(e) => setNewAudience(e.target.value)}
              placeholder="Audience"
              className="input"
              style={{ width: '100%', padding: '8px 12px', fontSize: 12 }}
            />
          </div>
          <div>
            <button
              type="button"
              onClick={handleGenerateBrief}
              disabled={isGenerating}
              className="btn btn-primary btn-sm"
              style={{ padding: '9px 18px' }}
            >
              {isGenerating ? 'Analyzing SERP...' : '✦ Generate Brief'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Brief View Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 'var(--space-6)', alignItems: 'start' }}>
        {/* Briefs List Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Saved Briefs ({briefs.length})
          </div>
          {briefs.map((b) => (
            <div
              key={b.id}
              onClick={() => setSelectedBrief(b)}
              className="card"
              style={{
                padding: '12px 14px',
                cursor: 'pointer',
                border: selectedBrief.id === b.id ? '1.5px solid var(--color-sage-primary)' : '1px solid var(--color-border)',
                background: selectedBrief.id === b.id ? 'var(--color-cream-warm)' : 'var(--surface-card)',
                transition: 'all 0.15s ease',
              }}
            >
              <span className="badge badge-sage" style={{ fontSize: 9, marginBottom: 4 }}>{b.searchIntent}</span>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.3 }}>
                {b.topic}
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4 }}>
                Keyword: <em>{b.primaryKeyword}</em>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Brief Inspector Detail */}
        <div className="card" style={{ padding: 'var(--space-6)' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--color-border)', paddingBottom: 16, marginBottom: 20 }}>
            <div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span className="badge badge-warm">{selectedBrief.searchIntent}</span>
                <span className="badge badge-sage">~{selectedBrief.estimatedWordCount} words</span>
                <span style={{ fontSize: 11, color: 'var(--color-success)', fontWeight: 600 }}>✓ Information Gain Blueprint</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {selectedBrief.topic}
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                <strong>Target Keyword:</strong> {selectedBrief.primaryKeyword} &nbsp;|&nbsp; <strong>Target Audience:</strong> {selectedBrief.targetAudience}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: 12 }}
              >
                Copy Markdown
              </button>
            </div>
          </div>

          {/* Section 1: Competitor Gaps & Information Gain */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-primary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>🎯</span>
              <span>Competitor SERP Gaps (Must-Win Opportunities)</span>
            </div>
            <div style={{ background: 'var(--surface-app)', padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-soft)' }}>
              {selectedBrief.competitorGaps.map((gap, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: idx < selectedBrief.competitorGaps.length - 1 ? 8 : 0, fontSize: 12, color: 'var(--color-text-secondary)' }}>
                  <span style={{ color: 'var(--color-error)', fontWeight: 700 }}>✕</span>
                  <span>{gap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Entities & Citations */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-primary)', marginBottom: 8 }}>
                Core Semantic Entities
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {selectedBrief.entities.map((ent) => (
                  <span key={ent} className="badge badge-sage" style={{ fontSize: 11 }}>{ent}</span>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-primary)', marginBottom: 8 }}>
                Required Authoritative Sources
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {selectedBrief.sourcesRequired.map((src, i) => (
                  <div key={i} style={{ fontSize: 11, display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: 'var(--surface-app)', borderRadius: 'var(--radius-sm)' }}>
                    <span>{src.title}</span>
                    <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>Min {src.minReliability}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Visual / Diagram Plan */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-primary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>📊</span>
              <span>Visual Media & Diagram Strategy (Requirement 51-54)</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {selectedBrief.visualPlan.map((v, i) => (
                <div key={i} style={{ padding: '10px 14px', background: 'var(--surface-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-soft)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                    <span style={{ color: 'var(--color-text-primary)' }}>{v.type} ({v.placement})</span>
                    <span className="badge badge-warm" style={{ fontSize: 9 }}>Deterministic SVG/Mermaid</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                    Prompt: <em>{v.prompt}</em>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Intent-Driven Outline */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-primary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>📑</span>
              <span>Dynamic Outline & Section Angles (No Cookie-Cutter Templates)</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {selectedBrief.outline.map((sec, i) => (
                <div key={i} style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--surface-card)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', fontFamily: 'var(--font-serif)' }}>
                      [{sec.level}] {sec.section}
                    </span>
                    <span className="badge badge-sage" style={{ fontSize: 10 }}>Step {i + 1}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 4 }}>
                    <strong>Angle:</strong> {sec.coreAngle}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-success)', fontWeight: 500 }}>
                    💡 <strong>Gain Point:</strong> {sec.gainPoints}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(38, 49, 38, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, backdropFilter: 'blur(3px)', padding: 20,
        }}>
          <div style={{
            background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-border)', width: '100%', maxWidth: 640,
            padding: 24, boxShadow: 'var(--shadow-xl)',
          }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
              Export Content Intelligence Brief
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Share this specification with freelance writers, in-house content strategists, or load it into an automated pipeline.
            </div>

            <textarea
              readOnly
              rows={12}
              value={getMarkdownBrief(selectedBrief)}
              className="input"
              style={{ width: '100%', padding: '10px 12px', fontSize: 11, fontFamily: 'monospace', lineHeight: 1.4, marginBottom: 16 }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="btn btn-primary btn-sm"
              >
                Copy Markdown Text
              </button>
              <button
                type="button"
                onClick={() => setShowExportModal(false)}
                className="btn btn-ghost btn-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
