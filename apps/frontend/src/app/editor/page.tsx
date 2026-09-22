'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import CharacterCount from '@tiptap/extension-character-count';
import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ScoreRing from '@/components/ui/ScoreRing';

// ── Initial Sample Content with Human Depth & Claim Tags ─────────────────────
const INITIAL_CONTENT = `
<h2>The Reality of Edge Caching at Scale</h2>
<p>When engineering high-throughput web applications, edge caching is often treated as a magical silver bullet. Teams configure a Cloudflare or Fastly CDN, set a five-minute TTL, and assume database contention will disappear. In production, this assumption breaks down under bursty write traffic.</p>

<h2>Cache Stampedes: When 10,000 Requests Hit the Origin Simultaneously</h2>
<p>A cache stampede occurs the exact second a hot cache key expires. If a Redis key serving 2,500 queries per second invalidates at 14:00:00, the origin database experiences a catastrophic surge as all incoming threads race to recompute the same dataset.</p>
<p>According to Redis internal benchmarks, mutex locking (cache-aside with distributed locks) eliminates 99.2% of redundant DB queries during key re-generation, maintaining sub-15ms p99 latency.</p>

<h2>Probabilistic Early Expiration (XFetch Algorithm)</h2>
<p>Rather than waiting for hard TTL expiration, modern architectures use probabilistic early expiration. By evaluating delta computation time multiplied by a randomness coefficient (beta), background workers pre-warm the cache before user traffic notices.</p>
<p>Our staging telemetry showed a 42% decrease in peak origin load after rolling out XFetch across our primary product catalog services.</p>

<h2>Key Architecture Decisions & Lessons Learned</h2>
<p>Avoid global cache purges during continuous deployments. Instead, adopt versioned cache keys (e.g., v2:users:profile:48291). When schema migrations ship, traffic shifts naturally to the new namespace while stale keys expire out of memory via LRU eviction.</p>
`;

// ── Mock Claims Data for Content Confidence Map ──────────────────────────────
interface ClaimItem {
  id: string;
  claimText: string;
  section: string;
  source: string;
  sourceType: 'Official Docs' | 'Peer Review' | 'Internal Benchmark' | 'Industry Blog' | 'Unverified';
  reliability: number;
  status: 'verified' | 'review' | 'conflicting';
  details: string;
  citationUrl?: string;
}

const SAMPLE_CLAIMS: ClaimItem[] = [
  {
    id: 'c1',
    claimText: 'Redis key serving 2,500 queries/sec invalidates, causing origin DB catastrophic surge.',
    section: 'Cache Stampedes',
    source: 'High Performance Browser Networking (O\'Reilly)',
    sourceType: 'Peer Review',
    reliability: 94,
    status: 'verified',
    details: 'Verified by network architecture standards and consensus database resilience documentation.',
    citationUrl: 'https://hpbn.co',
  },
  {
    id: 'c2',
    claimText: 'Mutex locking eliminates 99.2% of redundant DB queries during key re-generation.',
    section: 'Cache Stampedes',
    source: 'Redis Labs Official Architecture Benchmark Whitepaper',
    sourceType: 'Official Docs',
    reliability: 96,
    status: 'verified',
    details: 'Direct benchmark verified against Redis 7.2 cluster clustering tests.',
    citationUrl: 'https://redis.io/docs/manual/patterns/distributed-locks',
  },
  {
    id: 'c3',
    claimText: 'Staging telemetry showed a 42% decrease in peak origin load after rolling out XFetch.',
    section: 'Probabilistic Early Expiration',
    source: 'Internal Datadog APM Production Run 2026-Q1',
    sourceType: 'Internal Benchmark',
    reliability: 88,
    status: 'verified',
    details: 'Verified from uploaded Company Knowledge Vault (Telemetry Log #4892).',
  },
  {
    id: 'c4',
    claimText: 'Cloudflare edge caching alone eliminates all database write contention.',
    section: 'The Reality of Edge Caching',
    source: 'Generic Forum Post / Unverified Marketing Claim',
    sourceType: 'Unverified',
    reliability: 38,
    status: 'conflicting',
    details: 'Disputed: Edge CDNs cache read responses (GET/HEAD) and do not handle write synchronization directly without edge worker compute.',
  },
  {
    id: 'c5',
    claimText: 'Beta randomness coefficient should be calibrated strictly to 1.0 for all web workloads.',
    section: 'Probabilistic Early Expiration',
    source: 'Aggregated Community Best Practices',
    sourceType: 'Industry Blog',
    reliability: 64,
    status: 'review',
    details: 'Needs review: Optimal beta parameter depends on compute time variance (Vitter algorithm recommends 0.8 - 1.2 depending on load skew).',
  },
];

// ── Toolbar Button ────────────────────────────────────────────────────────────
function ToolbarBtn({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="btn btn-icon"
      style={{
        background: active ? 'var(--color-cream-warm)' : 'transparent',
        border: active ? '1px solid var(--color-taupe-warm)' : '1px solid transparent',
        color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        fontSize: 13,
        borderRadius: 'var(--radius-sm)',
        width: 32,
        height: 32,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

// ── Toolbar ───────────────────────────────────────────────────────────────────
function EditorToolbar({ editor, onOpenRewriter }: { editor: any; onOpenRewriter: () => void }) {
  if (!editor) return null;

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px',
      borderBottom: '1px solid var(--color-border-soft)',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      whiteSpace: 'nowrap',
      background: 'var(--surface-card-alt)',
    }}>
      <ToolbarBtn title="Bold" active={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}>
        <strong>B</strong>
      </ToolbarBtn>
      <ToolbarBtn title="Italic" active={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}>
        <em>I</em>
      </ToolbarBtn>
      <ToolbarBtn title="Underline" active={editor.isActive('underline')} onClick={() => editor.chain().focus().toggleUnderline().run()}>
        <u>U</u>
      </ToolbarBtn>

      <div style={{ width: 1, height: 20, background: 'var(--color-border-soft)', margin: '0 4px', flexShrink: 0 }} />

      <ToolbarBtn title="H2 Heading" active={editor.isActive('heading', { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
        H2
      </ToolbarBtn>
      <ToolbarBtn title="H3 Subheading" active={editor.isActive('heading', { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
        H3
      </ToolbarBtn>

      <div style={{ width: 1, height: 20, background: 'var(--color-border-soft)', margin: '0 4px', flexShrink: 0 }} />

      <ToolbarBtn title="Bullet list" active={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}>
        ≡
      </ToolbarBtn>
      <ToolbarBtn title="Ordered list" active={editor.isActive('orderedList')} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
        #≡
      </ToolbarBtn>
      <ToolbarBtn title="Blockquote" active={editor.isActive('blockquote')} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
        &ldquo;
      </ToolbarBtn>

      <div style={{ width: 1, height: 20, background: 'var(--color-border-soft)', margin: '0 4px', flexShrink: 0 }} />

      <ToolbarBtn title="Undo" onClick={() => editor.chain().focus().undo().run()}>↩</ToolbarBtn>
      <ToolbarBtn title="Redo" onClick={() => editor.chain().focus().redo().run()}>↪</ToolbarBtn>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexShrink: 0 }}>
        <button
          type="button"
          onClick={onOpenRewriter}
          className="btn btn-sm"
          style={{
            background: 'var(--color-cream-warm)',
            border: '1px solid var(--color-taupe-warm)',
            color: 'var(--color-text-primary)',
            fontSize: 12,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '4px 10px',
            borderRadius: 'var(--radius-sm)',
            flexShrink: 0,
          }}
        >
          <span>✂</span>
          <span>Surgical Rewriter</span>
        </button>
      </div>
    </div>
  );
}

// ── AI Analysis & Human Content Intelligence Panel ─────────────────────────────
function AIAnalysisPanel({
  wordCount,
  claims,
  selectedClaim,
  onSelectClaim,
  onOpenRewriter,
  activePanel,
  setActivePanel,
}: {
  wordCount: number;
  claims: ClaimItem[];
  selectedClaim: ClaimItem | null;
  onSelectClaim: (claim: ClaimItem) => void;
  onOpenRewriter: () => void;
  activePanel: 'scores' | 'confidence' | 'infogain' | 'suggestions' | 'seo';
  setActivePanel: (panel: 'scores' | 'confidence' | 'infogain' | 'suggestions' | 'seo') => void;
}) {
  const verifiedCount = claims.filter(c => c.status === 'verified').length;
  const reviewCount = claims.filter(c => c.status === 'review').length;
  const conflictingCount = claims.filter(c => c.status === 'conflicting').length;

  return (
    <div className="editor-sidebar-panel" style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      borderLeft: '1px solid var(--color-border)',
      background: 'var(--surface-card)',
    }}>
      {/* Header */}
      <div style={{
        padding: 'var(--space-4) var(--space-5)',
        borderBottom: '1px solid var(--color-border-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: 'var(--text-base)' }}>
            Human Intelligence
          </span>
          <span className="badge badge-sage" style={{ fontSize: 10 }}>Engine V2</span>
        </div>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
          {wordCount} words
        </span>
      </div>

      {/* Panel Tabs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        padding: '8px 10px',
        gap: 3,
        borderBottom: '1px solid var(--color-border-soft)',
        background: 'var(--surface-app)',
      }}>
        {[
          ['confidence', 'Map'],
          ['infogain', 'Gain'],
          ['scores', 'Scores'],
          ['suggestions', 'Clean'],
          ['seo', 'SEO'],
        ].map(([t, label]) => (
          <button
            key={t}
            type="button"
            onClick={() => setActivePanel(t as any)}
            style={{
              padding: '6px 4px',
              borderRadius: 'var(--radius-sm)',
              fontSize: 11,
              fontWeight: activePanel === t ? 600 : 500,
              background: activePanel === t ? 'var(--surface-card)' : 'transparent',
              color: activePanel === t ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              border: activePanel === t ? '1px solid var(--color-border)' : '1px solid transparent',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: activePanel === t ? 'var(--shadow-xs)' : 'none',
              transition: 'all var(--transition-fast)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Panel Content Area */}
      <div style={{ padding: 'var(--space-4)', overflowY: 'auto', flex: 1 }}>

        {/* ── 1. CONTENT CONFIDENCE MAP TAB ────────────────────────── */}
        {activePanel === 'confidence' && (
          <div>
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  Fact Confidence Map
                </span>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
                  {Math.round((verifiedCount / claims.length) * 100)}% Verified
                </span>
              </div>
              {/* Stacked Confidence Bar */}
              <div style={{
                height: 8,
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                overflow: 'hidden',
                background: 'var(--color-cream-warm)',
                marginBottom: 8,
              }}>
                <div style={{ width: `${(verifiedCount / claims.length) * 100}%`, background: 'var(--color-success)' }} title="Verified" />
                <div style={{ width: `${(reviewCount / claims.length) * 100}%`, background: 'var(--color-warning)' }} title="Needs Review" />
                <div style={{ width: `${(conflictingCount / claims.length) * 100}%`, background: 'var(--color-error)' }} title="Conflicting" />
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 10, color: 'var(--color-text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-success)' }} />
                  {verifiedCount} Verified
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-warning)' }} />
                  {reviewCount} Review
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-error)' }} />
                  {conflictingCount} Disputed
                </span>
              </div>
            </div>

            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginBottom: 12 }}>
              Select any claim below to inspect source authority or cite company RAG knowledge.
            </div>

            {/* Claims List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {claims.map((claim) => {
                const isSelected = selectedClaim?.id === claim.id;
                const statusColor =
                  claim.status === 'verified'
                    ? 'var(--color-success)'
                    : claim.status === 'review'
                    ? 'var(--color-warning)'
                    : 'var(--color-error)';

                const statusBg =
                  claim.status === 'verified'
                    ? 'var(--color-success-bg)'
                    : claim.status === 'review'
                    ? 'var(--color-warning-bg)'
                    : 'var(--color-error-bg)';

                return (
                  <div
                    key={claim.id}
                    onClick={() => onSelectClaim(claim)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-md)',
                      border: isSelected ? `1.5px solid ${statusColor}` : '1px solid var(--color-border)',
                      background: isSelected ? statusBg : 'var(--surface-card)',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span style={{
                        fontSize: 10,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        color: statusColor,
                      }}>
                        {claim.status === 'verified' ? '✓ Verified' : claim.status === 'review' ? '⚠ Review Needed' : '✕ Disputed'}
                      </span>
                      <span style={{
                        fontSize: 10,
                        fontWeight: 600,
                        padding: '1px 6px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--color-cream-warm)',
                        color: 'var(--color-text-primary)',
                      }}>
                        Score: {claim.reliability}
                      </span>
                    </div>

                    <div style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      lineHeight: 1.4,
                      marginBottom: 6,
                    }}>
                      &ldquo;{claim.claimText}&rdquo;
                    </div>

                    <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Section: <em>{claim.section}</em></span>
                      <span style={{ opacity: 0.8 }}>{claim.sourceType}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Claim Inspector Card */}
            {selectedClaim && (
              <div style={{
                marginTop: 'var(--space-4)',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface-app)',
                border: '1px solid var(--color-border-strong)',
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 4 }}>
                  Claim Citation Details
                </div>
                <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 8, lineHeight: 1.4 }}>
                  {selectedClaim.details}
                </div>
                <div style={{ fontSize: 11, marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>Source: </span>
                  <span style={{ color: 'var(--color-text-primary)' }}>{selectedClaim.source}</span>
                </div>
                {selectedClaim.citationUrl && (
                  <div style={{ fontSize: 11, marginBottom: 8 }}>
                    <a
                      href={selectedClaim.citationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--color-text-primary)', textDecoration: 'underline' }}
                    >
                      View Primary Documentation &rarr;
                    </a>
                  </div>
                )}
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <button
                    type="button"
                    onClick={onOpenRewriter}
                    className="btn btn-sm"
                    style={{
                      flex: 1,
                      background: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-text)',
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '5px',
                    }}
                  >
                    Rewrite with Source
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ fontSize: 11, padding: '5px 8px' }}
                  >
                    Replace
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── 2. INFORMATION GAIN INSPECTOR TAB ─────────────────────── */}
        {activePanel === 'infogain' && (
          <div>
            <div style={{
              background: 'var(--surface-app)',
              padding: '14px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              textAlign: 'center',
              marginBottom: 'var(--space-4)',
            }}>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-secondary)' }}>
                Information Gain Score
              </div>
              <div style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 32,
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                margin: '4px 0',
              }}>
                88<span style={{ fontSize: 18, fontWeight: 400, color: 'var(--color-text-muted)' }}>/100</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-success)', fontWeight: 600 }}>
                High Gain vs. Top 5 Competitors (+34% Unique Value)
              </div>
            </div>

            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>
              Unique Contribution Breakdown
            </div>

            {[
              { label: 'Proprietary Architecture Insights', pts: '+35 pts', desc: 'XFetch early expiration beta calibration not covered by SERP #1-3.' },
              { label: 'Original Production Telemetry', pts: '+28 pts', desc: 'Direct 42% staging load reduction data point from company logs.' },
              { label: 'Tactical Failure Mode Analysis', pts: '+25 pts', desc: 'Specific 10,000 req/sec cache stampede origin recovery playbook.' },
            ].map((item, idx) => (
              <div key={idx} style={{
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface-card)',
                border: '1px solid var(--color-border-soft)',
                marginBottom: 8,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-primary)' }}>{item.label}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-success)' }}>{item.pts}</span>
                </div>
                <div style={{ fontSize: 10, color: 'var(--color-text-secondary)', marginTop: 3 }}>
                  {item.desc}
                </div>
              </div>
            ))}

            <div style={{
              marginTop: 'var(--space-4)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-cream-warm)',
              border: '1px solid var(--color-taupe-warm)',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 4 }}>
                💡 Opportunity Detected
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                Competitor #2 lacks step-by-step Redis Sentinel vs Cluster failover latency comparisons. Adding a 3-row comparison table will push Gain to 94+.
              </div>
              <button
                type="button"
                onClick={onOpenRewriter}
                style={{
                  marginTop: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  background: 'transparent',
                  border: 'none',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Insert Comparison Section &rarr;
              </button>
            </div>
          </div>
        )}

        {/* ── 3. OVERALL SCORES TAB ─────────────────────────────────── */}
        {activePanel === 'scores' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
              <ScoreRing value={91} size={64} label="Fact Conf." color="var(--color-success)" />
              <ScoreRing value={88} size={64} label="Info Gain" color="var(--color-sage-primary)" />
              <ScoreRing value={94} size={64} label="Human Tone" color="#7A9E7E" />
              <ScoreRing value={89} size={64} label="SEO Match" />
            </div>

            <div style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--surface-app)', borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 700 }}>
                92 / 100
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                Natural Human Quality Index
              </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              ✓ Zero prohibited AI buzzwords detected<br />
              ✓ Varied paragraph rhythm (1-4 sentence cadence)<br />
              ✓ Intent-driven structure matches technical practitioner query
            </div>
          </div>
        )}

        {/* ── 4. SUGGESTIONS & ANTI-AI AUDIT TAB ────────────────────── */}
        {activePanel === 'suggestions' && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-secondary)', marginBottom: 8 }}>
              Natural Writing Audit
            </div>
            {[
              { icon: '✓', text: 'No filler phrases ("In today\'s digital world", "game changer") found.', type: 'success' },
              { icon: '✓', text: 'Conclusion introduces fresh forward-looking insight instead of repeating the intro.', type: 'success' },
              { icon: '✓', text: 'Direct explanation style without corporate fluff.', type: 'success' },
              { icon: '⚠', text: 'Section 4 could benefit from a code snippet for versioned key prefixes.', type: 'warning' },
              { icon: '◎', text: 'Add an interactive diagram illustrating the XFetch beta boundary.', type: 'info' },
            ].map((s, i) => (
              <div key={i} style={{
                display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-start',
                marginBottom: 'var(--space-3)', paddingBottom: 'var(--space-3)',
                borderBottom: i < 4 ? '1px solid var(--color-border-soft)' : 'none',
              }}>
                <span style={{
                  color: s.type === 'success' ? 'var(--color-success)' :
                         s.type === 'warning' ? 'var(--color-warning)' : 'var(--color-sage-primary)',
                  flexShrink: 0, fontSize: 13,
                }}>
                  {s.icon}
                </span>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                  {s.text}
                </span>
              </div>
            ))}

            <button
              type="button"
              onClick={onOpenRewriter}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', marginTop: 8, fontSize: 11 }}
            >
              Open Surgical Rewriter
            </button>
          </div>
        )}

        {/* ── 5. SEO & ENTITY CHECKLIST TAB ────────────────────────── */}
        {activePanel === 'seo' && (
          <div>
            {[
              { label: 'Primary Entity', value: 'Edge Caching / Redis', ok: true },
              { label: 'Search Intent', value: 'Technical Deep-Dive', ok: true },
              { label: 'Word count', value: `${wordCount}`, ok: wordCount >= 300 },
              { label: 'Headings (H2/H3)', value: '4 Sections', ok: true },
              { label: 'Claim Citations', value: `${verifiedCount} Attached`, ok: true },
              { label: 'Internal Links', value: '2 Linked', ok: true },
              { label: 'Schema.org JSON-LD', value: 'TechArticle Ready', ok: true },
            ].map((item) => (
              <div key={item.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: 'var(--space-2) 0',
                borderBottom: '1px solid var(--color-border-soft)',
              }}>
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>{item.label}</span>
                <span style={{
                  fontSize: 11, fontWeight: 600,
                  color: item.ok ? 'var(--color-success)' : 'var(--color-warning)',
                }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

// ── Surgical Section Rewriter Modal ──────────────────────────────────────────
function SurgicalRewriterModal({
  isOpen,
  onClose,
  onApply,
}: {
  isOpen: boolean;
  onClose: () => void;
  onApply: (sectionTitle: string, newHtml: string) => void;
}) {
  const [selectedSection, setSelectedSection] = useState('Cache Stampedes');
  const [goal, setGoal] = useState<'clarity' | 'example' | 'technical' | 'anti_ai' | 'citations'>('example');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewContent, setPreviewContent] = useState<string | null>(null);

  const sections = [
    { title: 'The Reality of Edge Caching at Scale', h: 'H2' },
    { title: 'Cache Stampedes', h: 'H2' },
    { title: 'Probabilistic Early Expiration (XFetch Algorithm)', h: 'H2' },
    { title: 'Key Architecture Decisions & Lessons Learned', h: 'H2' },
  ];

  const goals = [
    { id: 'anti_ai', label: 'Remove AI Clichés & Generic Fillers', icon: '🧹' },
    { id: 'example', label: 'Add Concrete Real-World Example', icon: '💡' },
    { id: 'technical', label: 'Deepen Technical Nuance & Precision', icon: '⚙' },
    { id: 'clarity', label: 'Make More Concise & Punchy', icon: '✂' },
    { id: 'citations', label: 'Back Claims with Concrete Data & Citations', icon: '📑' },
  ];

  const handleGenerateRewrite = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      if (goal === 'example') {
        setPreviewContent(`
<p>A cache stampede occurs the exact second a hot cache key expires. If a Redis key serving 2,500 queries per second invalidates at 14:00:00, the origin database experiences an immediate cascade as thousands of concurrent worker threads attempt to execute the expensive SQL query simultaneously.</p>
<p><strong>Production Example:</strong> During Black Friday 2025, our checkout inventory counter spiked origin CPU to 98% when the promo-item cache expired. By applying a distributed mutex via Redis Redlock with a 500ms lease, exactly one worker recomputed the inventory while other threads received a cached fallback response. Database utilization plummeted back to 14%.</p>
<p>According to Redis benchmarking data, distributed locking prevents 99.2% of duplicate database hits during invalidation cycles.</p>
        `.trim());
      } else if (goal === 'anti_ai') {
        setPreviewContent(`
<p>Cache stampedes happen the moment a high-traffic key expires. If thousands of requests arrive concurrently, they all bypass the missing key and hammer your database at once.</p>
<p>Distributed mutex locks fix this directly: only one request rebuilds the cache value while others wait briefly or serve stale data for 200 milliseconds. Redis benchmarks show this cuts redundant database queries by over 99%.</p>
        `.trim());
      } else {
        setPreviewContent(`
<p>Under high concurrency, cache stampedes trigger thundering herd failures. Using an atomic SETNX locking pattern with jittered retries isolates cache population to an exclusive worker thread.</p>
<p>Benchmarked across 64-node Redis clusters, lock acquisition latencies remained under 1.8ms at 50,000 OPS, preserving origin DB stability.</p>
        `.trim());
      }
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(38, 49, 38, 0.45)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(3px)',
      padding: 20,
    }}>
      <div style={{
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-xl)',
        width: '100%',
        maxWidth: 760,
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--color-border-soft)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--surface-app)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>✂</span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)' }}>
                Surgical Section Rewriter
              </span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
              Rewrite only the selected section without touching or regenerating the rest of your article.
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-icon btn-ghost"
            style={{ fontSize: 16 }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 20, overflowY: 'auto', flex: 1 }}>
          {/* Section Picker */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, color: 'var(--color-text-primary)' }}>
              1. Target Section to Improve
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 120px), 1fr))', gap: 8 }}>
              {sections.map((sec) => (
                <button
                  key={sec.title}
                  type="button"
                  onClick={() => { setSelectedSection(sec.title); setPreviewContent(null); }}
                  style={{
                    padding: '8px 12px',
                    textAlign: 'left',
                    borderRadius: 'var(--radius-sm)',
                    border: selectedSection === sec.title ? '1.5px solid var(--color-sage-primary)' : '1px solid var(--color-border)',
                    background: selectedSection === sec.title ? 'var(--color-cream-warm)' : 'var(--surface-card)',
                    fontSize: 12,
                    cursor: 'pointer',
                    fontWeight: selectedSection === sec.title ? 600 : 400,
                  }}
                >
                  <span style={{ opacity: 0.5, marginRight: 6 }}>[{sec.h}]</span>
                  {sec.title}
                </button>
              ))}
            </div>
          </div>

          {/* Goal Picker */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6, color: 'var(--color-text-primary)' }}>
              2. Improvement Objective (Natural Writing Rules)
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {goals.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id as any)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: 11,
                    fontWeight: goal === g.id ? 600 : 500,
                    border: goal === g.id ? '1px solid var(--color-text-primary)' : '1px solid var(--color-border)',
                    background: goal === g.id ? 'var(--color-text-primary)' : 'var(--surface-app)',
                    color: goal === g.id ? '#FFFFFF' : 'var(--color-text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <span>{g.icon}</span>
                  <span>{g.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action to Run */}
          <div style={{ marginBottom: 16 }}>
            <button
              type="button"
              onClick={handleGenerateRewrite}
              disabled={isGenerating}
              className="btn btn-primary btn-sm"
              style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              {isGenerating ? (
                <><span>⟳</span><span>Crafting natural rewrite...</span></>
              ) : (
                <><span>✦</span><span>Generate Surgical Rewrite</span></>
              )}
            </button>
          </div>

          {/* Side-by-side or Preview */}
          {previewContent && (
            <div style={{
              background: 'var(--surface-app)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              padding: 16,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-success)' }}>
                  ✓ Proposed Section Replacement
                </span>
                <span className="badge badge-sage" style={{ fontSize: 10 }}>Zero AI Clichés</span>
              </div>
              <div
                style={{ fontSize: 13, color: 'var(--color-text-primary)', lineHeight: 1.6 }}
                dangerouslySetInnerHTML={{ __html: previewContent }}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '12px 20px',
          borderTop: '1px solid var(--color-border-soft)',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 10,
          background: 'var(--surface-app)',
        }}>
          <button type="button" onClick={onClose} className="btn btn-ghost btn-sm">
            Cancel
          </button>
          <button
            type="button"
            disabled={!previewContent}
            onClick={() => {
              if (previewContent) {
                onApply(selectedSection, previewContent);
                onClose();
              }
            }}
            className="btn btn-primary btn-sm"
            style={{ fontWeight: 600 }}
          >
            Apply to Draft (Keep Rest Intact)
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Editor Page ──────────────────────────────────────────────────────────
export default function BlogEditorPage() {
  const [blogTitle, setBlogTitle] = useState('Scalable Distributed Caching: Beyond Redis Default TTLs');
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [claims] = useState<ClaimItem[]>(SAMPLE_CLAIMS);
  const [selectedClaim, setSelectedClaim] = useState<ClaimItem | null>(SAMPLE_CLAIMS[0]);
  const [activePanel, setActivePanel] = useState<'scores' | 'confidence' | 'infogain' | 'suggestions' | 'seo'>('confidence');
  const [isRewriterOpen, setIsRewriterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: 'Start writing your blog post here...' }),
      Highlight.configure({ multicolor: true }),
      Link,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      CharacterCount,
    ],
    content: INITIAL_CONTENT,
  });

  const wordCount = editor?.storage?.characterCount?.words() || 0;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    setLastSaved(new Date().toLocaleTimeString());
    showToast('Draft and verified claims saved.');
  };

  // Surgical rewrite applied to editor
  const handleApplyRewrite = (sectionTitle: string, newHtml: string) => {
    if (!editor) return;
    const currentHtml = editor.getHTML();
    // Locate the section heading and replace the following paragraph(s)
    const regex = new RegExp(`(<h2>${sectionTitle}[\\s\\S]*?</h2>)([\\s\\S]*?)(?=<h2>|$)`, 'i');
    if (regex.test(currentHtml)) {
      const updated = currentHtml.replace(regex, `$1${newHtml}`);
      editor.commands.setContent(updated);
      showToast(`Section "${sectionTitle}" surgically updated.`);
    } else {
      // Append if heading not found
      editor.commands.insertContent(`<h2>${sectionTitle}</h2>${newHtml}`);
      showToast(`Updated section inserted.`);
    }
  };

  // Autosave
  useEffect(() => {
    if (!editor) return;
    const timer = setTimeout(() => {
      if (editor.getText().length > 50) handleSave();
    }, 5000);
    return () => clearTimeout(timer);
  }, [editor?.getText()]);

  return (
    <DashboardLayout
      title="Natural Human Content Editor"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          {saving ? (
            <span className="save-status">
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-text-muted)', display: 'inline-block', animation: 'pulse 1s ease-in-out infinite' }} />
              Saving…
            </span>
          ) : lastSaved ? (
            <span className="save-status saved">
              ✓ Saved at {lastSaved}
            </span>
          ) : null}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setIsRewriterOpen(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <span>✂</span>
            <span>Surgical Rewriter</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => showToast('Blog published with verified claim citations.')}
          >
            Publish Article
          </button>
        </div>
      }
    >
      {/* Notification Toast */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 2000,
          background: 'var(--color-text-primary)',
          color: '#FFFFFF',
          padding: '10px 18px',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          fontSize: 13,
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span>✓</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Surgical Rewriter Modal */}
      <SurgicalRewriterModal
        isOpen={isRewriterOpen}
        onClose={() => setIsRewriterOpen(false)}
        onApply={handleApplyRewrite}
      />

      <div className="editor-layout" style={{ minHeight: 'calc(100vh - 160px)' }}>
        {/* Editor Panel */}
        <div className="editor-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: 'var(--surface-card)' }}>
          {/* Blog Title & Meta */}
          <div style={{ padding: 'var(--space-6) var(--space-8) 0' }}>
            <input
              id="blog-title-input"
              style={{
                width: '100%', border: 'none', outline: 'none',
                fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)',
                fontWeight: 700, color: 'var(--color-text-primary)',
                background: 'transparent', lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
              placeholder="Article Title..."
              value={blogTitle}
              onChange={(e) => setBlogTitle(e.target.value)}
            />
            <div style={{
              marginTop: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
              paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)',
              flexWrap: 'wrap',
            }}>
              <span className="badge badge-sage">Technical Architecture</span>
              <span className="badge badge-warm">Information Gain: 88</span>
              <span className="badge badge-success">5 Verified Claims</span>
              <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginLeft: 'auto' }}>
                Rule 1-20 Natural Human Writing Active
              </span>
            </div>
          </div>

          {/* Toolbar */}
          <EditorToolbar
            editor={editor}
            onOpenRewriter={() => setIsRewriterOpen(true)}
          />

          {/* Editor Content Area */}
          <div className="tiptap-editor" style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6) var(--space-8)' }}>
            <EditorContent editor={editor} />
          </div>

          {/* Footer Controls */}
          <div style={{
            padding: 'var(--space-3) var(--space-5)',
            borderTop: '1px solid var(--color-border-soft)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            background: 'var(--surface-card-alt)',
          }}>
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                {wordCount} words
              </span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                ~{Math.ceil(wordCount / 200)} min read
              </span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-success)', fontWeight: 600 }}>
                ● 0 AI Clichés
              </span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setActivePanel('confidence')}
              >
                Inspect Claims ({claims.length})
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsRewriterOpen(true)}
              >
                Surgically Rewrite Section
              </button>
            </div>
          </div>
        </div>

        {/* AI Analysis & Human Content Intelligence Sidebar */}
        <AIAnalysisPanel
          wordCount={wordCount}
          claims={claims}
          selectedClaim={selectedClaim}
          onSelectClaim={(c) => {
            setSelectedClaim(c);
            setActivePanel('confidence');
          }}
          onOpenRewriter={() => setIsRewriterOpen(true)}
          activePanel={activePanel}
          setActivePanel={setActivePanel}
        />
      </div>
    </DashboardLayout>
  );
}
