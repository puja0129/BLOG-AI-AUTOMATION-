'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ScoreRing from '@/components/ui/ScoreRing';

export default function SeoAnalyzerPage() {
  const [urlOrText, setUrlOrText] = useState('https://blog.acme.io/modern-content-intelligence-2025');
  const [targetKeyword, setTargetKeyword] = useState('AI content intelligence');
  const [analyzing, setAnalyzing] = useState(false);
  const [serpView, setSerpView] = useState<'desktop' | 'mobile'>('desktop');

  const handleRunAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 800);
  };

  return (
    <DashboardLayout
      title="SEO Analyzer"
      actions={
        <button className="btn btn-primary btn-sm" onClick={handleRunAudit}>
          ✦ New Audit
        </button>
      }
    >
      <div className="page-header">
        <h1 className="page-title">On-Page SEO Analyzer</h1>
        <p className="page-subtitle">Deep semantic audit, SERP simulation, keyword density verification, and search intent alignment.</p>
      </div>

      {/* Input bar */}
      <form onSubmit={handleRunAudit} className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: 'var(--space-3)', alignItems: 'end' }}>
          <div>
            <label className="label">Target Webpage URL or Published Article</label>
            <input
              className="input"
              value={urlOrText}
              onChange={(e) => setUrlOrText(e.target.value)}
              placeholder="https://example.com/blog/article-slug"
            />
          </div>
          <div>
            <label className="label">Primary Keyword Target</label>
            <input
              className="input"
              value={targetKeyword}
              onChange={(e) => setTargetKeyword(e.target.value)}
              placeholder="e.g. AI content intelligence"
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={analyzing} style={{ height: 42 }}>
            {analyzing ? 'Auditing...' : 'Run Audit'}
          </button>
        </div>
      </form>

      {/* Main Score Overview */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ScoreRing value={92} size={70} />
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Overall SEO Health</div>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>Excellent (92/100)</div>
            <span className="badge badge-success" style={{ marginTop: 4 }}>Top 5% Tier</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ScoreRing value={88} size={70} color="#7A9E7E" />
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>SERP Click Potential</div>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>Strong CTR</div>
            <span className="badge badge-sage" style={{ marginTop: 4 }}>Title & Snippet Optimized</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ScoreRing value={85} size={70} color="#B5B09A" />
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Semantic Depth</div>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>Comprehensive</div>
            <span className="badge badge-cream" style={{ marginTop: 4 }}>18/22 LSI Entities</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ScoreRing value={95} size={70} color="#A4B59A" />
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Technical & Tags</div>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>100% Passed</div>
            <span className="badge badge-success" style={{ marginTop: 4 }}>Canonical & OG Valid</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'var(--space-6)' }}>
        {/* Left Column: SERP & Headings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* SERP Preview Simulator */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 16, fontFamily: 'Playfair Display, serif' }}>
                  Google SERP Simulation
                </h3>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>How your snippet renders in organic search</span>
              </div>
              <div className="tabs" style={{ margin: 0 }}>
                <button
                  className={`tab ${serpView === 'desktop' ? 'active' : ''}`}
                  onClick={() => setSerpView('desktop')}
                >
                  Desktop
                </button>
                <button
                  className={`tab ${serpView === 'mobile' ? 'active' : ''}`}
                  onClick={() => setSerpView('mobile')}
                >
                  Mobile
                </button>
              </div>
            </div>

            {/* Google snippet box */}
            <div style={{
              background: '#FFFFFF',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-4)',
              maxWidth: serpView === 'mobile' ? 380 : '100%',
              boxShadow: '0 2px 8px rgba(38, 49, 38, 0.04)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--color-sage-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>
                  A
                </div>
                <div>
                  <div style={{ fontSize: 12, color: '#202124', fontWeight: 500 }}>blog.acme.io</div>
                  <div style={{ fontSize: 11, color: '#5f6368' }}>https://blog.acme.io › modern-content-intelligence-2025</div>
                </div>
              </div>

              <div style={{ color: '#1a0dab', fontSize: 18, fontWeight: 400, lineHeight: 1.3, marginBottom: 4, cursor: 'pointer' }}>
                AI Content Intelligence in 2025: Strategic Editorial Guide & Insights
              </div>

              <div style={{ color: '#4d5156', fontSize: 13, lineHeight: 1.5 }}>
                <span style={{ color: '#70757a', fontSize: 12 }}>Jan 12, 2025 — </span>
                Discover how modern editorial teams leverage AI content intelligence to preserve human brand voice, elevate technical SEO rankings, and produce trustworthy content.
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12, color: 'var(--color-text-secondary)' }}>
              <div>Title Length: <strong>58 / 60 chars</strong> <span style={{ color: 'var(--color-success)' }}>✓ Optimal</span></div>
              <div>Meta Description: <strong>148 / 160 chars</strong> <span style={{ color: 'var(--color-success)' }}>✓ Optimal</span></div>
            </div>
          </div>

          {/* Headings Hierarchy Tree */}
          <div className="card">
            <h3 style={{ margin: '0 0 var(--space-2) 0', fontSize: 16, fontFamily: 'Playfair Display, serif' }}>
              Headings & Content Hierarchy
            </h3>
            <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              A well-structured heading outline guides crawlers and readers through the logical narrative.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { tag: 'H1', text: 'AI Content Intelligence in 2025: Strategic Editorial Guide', valid: true },
                { tag: 'H2', text: 'Why Traditional Content Generation Fails Modern Readers', valid: true },
                { tag: 'H3', text: 'The Peril of Generic AI Patterns and Clichés', valid: true },
                { tag: 'H3', text: 'How Search Engines Quantify Editorial Depth', valid: true },
                { tag: 'H2', text: 'Core Pillars of an AI Intelligence Workflow', valid: true },
                { tag: 'H3', text: 'Automated Fact-Verification Against Primary Sources', valid: true },
                { tag: 'H3', text: 'Dynamic Semantic Keyword Coverage and Density', valid: true },
                { tag: 'H2', text: 'Conclusion & Next Steps for Editorial Teams', valid: true },
              ].map((h, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: h.tag === 'H1' ? 'var(--color-cream-warm)' : 'var(--surface-app)',
                    marginLeft: h.tag === 'H3' ? 24 : h.tag === 'H2' ? 12 : 0,
                    fontSize: 13,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: h.tag === 'H1' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                      background: 'rgba(0,0,0,0.06)',
                      padding: '2px 6px',
                      borderRadius: 4,
                    }}
                  >
                    {h.tag}
                  </span>
                  <span style={{ flex: 1, color: 'var(--color-text-primary)' }}>{h.text}</span>
                  <span style={{ color: 'var(--color-success)', fontSize: 12 }}>✓ Valid</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Keyword Density & Audit Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Keyword Density & Semantic Coverage */}
          <div className="card">
            <h3 style={{ margin: '0 0 var(--space-3) 0', fontSize: 16, fontFamily: 'Playfair Display, serif' }}>
              Keyword & Entity Coverage
            </h3>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                <span style={{ fontWeight: 600 }}>Primary: &ldquo;{targetKeyword}&rdquo;</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>1.8% Density (14 occurrences)</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill fill-sage" style={{ width: '60%' }} />
              </div>
              <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4, display: 'block' }}>
                Recommended range: 1.2% - 2.2%. Well balanced.
              </span>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border-soft)', paddingTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--color-text-secondary)' }}>
                Semantic LSI Entities (18 / 22 found)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  { name: 'information gain', found: true },
                  { name: 'search intent', found: true },
                  { name: 'E-E-A-T guidelines', found: true },
                  { name: 'factual accuracy', found: true },
                  { name: 'topic authority', found: true },
                  { name: 'SERP features', found: true },
                  { name: 'internal linking', found: true },
                  { name: 'vector embeddings', found: false },
                  { name: 'content decay', found: false },
                ].map((ent) => (
                  <span
                    key={ent.name}
                    className={`badge ${ent.found ? 'badge-sage' : 'badge-cream'}`}
                    style={{ opacity: ent.found ? 1 : 0.6 }}
                  >
                    {ent.found ? '✓ ' : '+ '} {ent.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actionable Recommendations */}
          <div className="card">
            <h3 style={{ margin: '0 0 var(--space-3) 0', fontSize: 16, fontFamily: 'Playfair Display, serif' }}>
              Audit Recommendations
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                {
                  level: 'warning',
                  title: 'Add 2 internal links to related topic clusters',
                  desc: 'Link to your "Keyword Research Fundamentals" pillar to strengthen site architecture.',
                },
                {
                  level: 'info',
                  title: 'Include an FAQ schema accordion',
                  desc: 'Adding FAQ structured data increases eligibility for rich snippet search features.',
                },
                {
                  level: 'success',
                  title: 'Image Alt Attributes are 100% complete',
                  desc: 'All 4 embedded graphics contain descriptive, non-stuffed alt texts.',
                },
                {
                  level: 'success',
                  title: 'Exact match keyword in first 100 words',
                  desc: 'Primary target appears prominently in the opening thesis paragraph.',
                },
              ].map((rec, i) => (
                <div
                  key={i}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border-soft)',
                    background: rec.level === 'warning' ? 'var(--color-warning-bg)' : 'var(--surface-app)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span
                      className={`badge ${
                        rec.level === 'warning'
                          ? 'badge-warning'
                          : rec.level === 'success'
                          ? 'badge-success'
                          : 'badge-info'
                      }`}
                      style={{ fontSize: 10, padding: '1px 6px' }}
                    >
                      {rec.level.toUpperCase()}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{rec.title}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                    {rec.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
