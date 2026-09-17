'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ScoreRing from '@/components/ui/ScoreRing';

interface MediaCandidate {
  id: string;
  title: string;
  section: string;
  visualType: string;
  sourceType: 'AI_GENERATED' | 'STOCK_LICENSED' | 'WEBSITE_MEDIA' | 'USER_UPLOADED' | 'UNVERIFIED_SOURCE';
  provider: string;
  imageUrl: string;
  author?: string;
  license: string;
  licenseVerified: boolean;
  attributionRequired: boolean;
  attributionText?: string;
  qualityScore: number;
  relevanceScore: number;
  realismScore: number;
  artifactsScore: number;
  costUsd: number;
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';
  seoFilename: string;
  dimensions: string;
  promptUsed?: string;
}

const initialCandidates: MediaCandidate[] = [
  {
    id: 'cand-1',
    title: 'How Solar Panels Work',
    section: 'Featured Image (Header Hero)',
    visualType: 'FEATURED_IMAGE',
    sourceType: 'AI_GENERATED',
    provider: 'OpenAI DALL-E 3',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&q=80',
    author: 'AI Prompt Agent (Context-Specific)',
    license: 'Owned (Generated)',
    licenseVerified: true,
    attributionRequired: false,
    qualityScore: 91,
    relevanceScore: 95,
    realismScore: 89,
    artifactsScore: 94,
    costUsd: 0.04,
    status: 'PENDING_APPROVAL',
    seoFilename: 'how-solar-panels-work-residential-installation.webp',
    dimensions: '1200 × 630 (16:9)',
    promptUsed: 'Create a realistic editorial photograph of a residential rooftop solar installation in Gujarat, India, photographed in natural afternoon light, showing realistic rooftop details, wiring and surrounding residential architecture.',
  },
  {
    id: 'cand-2',
    title: 'How Blockchain Transactions Work',
    section: 'Consensus & Block Verification',
    visualType: 'DIAGRAM',
    sourceType: 'AI_GENERATED',
    provider: 'ImagePromptAgent Technical Studio',
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    author: 'Diagram Engine',
    license: 'Owned (Custom Diagram)',
    licenseVerified: true,
    attributionRequired: false,
    qualityScore: 94,
    relevanceScore: 98,
    realismScore: 92,
    artifactsScore: 96,
    costUsd: 0.04,
    status: 'APPROVED',
    seoFilename: 'blockchain-transaction-flow-diagram.webp',
    dimensions: '1600 × 900',
    promptUsed: 'Minimalist technical architectural diagram illustrating blockchain transaction verification flow with cryptographic node connections in calm sage and cream tones.',
  },
  {
    id: 'cand-3',
    title: 'Modern Content Strategy',
    section: 'Collaborative Editorial Planning',
    visualType: 'REAL_PHOTOGRAPH',
    sourceType: 'STOCK_LICENSED',
    provider: 'Unsplash API',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    author: 'Austin Distel',
    license: 'Unsplash Commercial License',
    licenseVerified: true,
    attributionRequired: true,
    attributionText: 'Photo by Austin Distel on Unsplash',
    qualityScore: 96,
    relevanceScore: 90,
    realismScore: 98,
    artifactsScore: 99,
    costUsd: 0.00,
    status: 'APPROVED',
    seoFilename: 'collaborative-editorial-planning-team.webp',
    dimensions: '1920 × 1080',
  },
  {
    id: 'cand-4',
    title: 'Search Intent Nuances',
    section: 'Competitive SERP Matrix',
    visualType: 'CHART',
    sourceType: 'WEBSITE_MEDIA',
    provider: 'Internal Media Library',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    author: 'Brand Asset Repository',
    license: 'Owned Brand Asset',
    licenseVerified: true,
    attributionRequired: false,
    qualityScore: 92,
    relevanceScore: 91,
    realismScore: 90,
    artifactsScore: 95,
    costUsd: 0.00,
    status: 'APPROVED',
    seoFilename: 'search-intent-matrix-breakdown.webp',
    dimensions: '1600 × 1000',
  },
];

export default function MediaStudioPage() {
  const [candidates, setCandidates] = useState<MediaCandidate[]>(initialCandidates);
  const [activeTab, setActiveTab] = useState<'queue' | 'workflow' | 'cost'>('queue');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [selectedCandidate, setSelectedCandidate] = useState<MediaCandidate | null>(initialCandidates[0]);

  // Section planner input
  const [plannerSection, setPlannerSection] = useState('How Solar Panels Work');
  const [plannerResult, setPlannerResult] = useState<any>(null);
  const [planning, setPlanning] = useState(false);

  const handleApprove = (id: string) => {
    setCandidates(candidates.map((c) => (c.id === id ? { ...c, status: 'APPROVED' } : c)));
  };

  const handleReject = (id: string) => {
    setCandidates(candidates.map((c) => (c.id === id ? { ...c, status: 'REJECTED' } : c)));
  };

  const handleSimulateDecision = (e: React.FormEvent) => {
    e.preventDefault();
    setPlanning(true);
    setTimeout(() => {
      setPlanning(false);
      setPlannerResult({
        visualType: plannerSection.toLowerCase().includes('how') || plannerSection.toLowerCase().includes('process') ? 'DIAGRAM' : 'REAL_PHOTOGRAPH',
        decision: 'EXISTING_MEDIA_CHECK_FIRST',
        recommendedPrompt: `Create a realistic editorial photograph of ${plannerSection}, photographed in natural afternoon light, showing authentic textures, realistic environment, and high contrast detail.`,
        aspectRatio: '16:9',
        reasoning: 'Evaluated section context: Preferred authentic contextual visual over generic stock artwork.',
      });
    }, 700);
  };

  const filteredCandidates = candidates.filter((c) => {
    if (filterType === 'ALL') return true;
    if (filterType === 'PENDING') return c.status === 'PENDING_APPROVAL';
    if (filterType === 'APPROVED') return c.status === 'APPROVED';
    if (filterType === 'AI_GENERATED') return c.sourceType === 'AI_GENERATED';
    if (filterType === 'STOCK_LICENSED') return c.sourceType === 'STOCK_LICENSED';
    return true;
  });

  return (
    <DashboardLayout
      title="Smart Image Studio"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => alert('Opening Media Upload Modal...')}>
            ↑ Upload Brand Media
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setActiveTab('workflow')}>
            ✦ Image Planner
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Smart Blog Image Automation</h1>
        <p className="page-subtitle">
          Intelligent visual decisions: reuses existing media, searches licensed stock, and synthesizes hyper-realistic, artifact-free AI visuals with full provenance.
        </p>
      </div>

      {/* Top Stat Metrics (Req 64) */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-value">42</div>
          <div className="stat-label">AI Images Generated</div>
          <div className="stat-change up">$1.68 total AI cost</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">18</div>
          <div className="stat-label">Media Reused (Saved)</div>
          <div className="stat-change up">$0.72 saved from reuse</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">34</div>
          <div className="stat-label">Licensed Stock Used</div>
          <div className="stat-change up">100% Attribution Verified</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">$0.12</div>
          <div className="stat-label">Average Cost Per Blog</div>
          <div className="stat-change up">Far below $0.50 budget</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
        <button
          className={`tab ${activeTab === 'queue' ? 'active' : ''}`}
          onClick={() => setActiveTab('queue')}
        >
          Approval Queue ({candidates.filter((c) => c.status === 'PENDING_APPROVAL').length} Pending)
        </button>
        <button
          className={`tab ${activeTab === 'workflow' ? 'active' : ''}`}
          onClick={() => setActiveTab('workflow')}
        >
          Image Decision Workflow Studio
        </button>
        <button
          className={`tab ${activeTab === 'cost' ? 'active' : ''}`}
          onClick={() => setActiveTab('cost')}
        >
          Cost & Provenance Registry
        </button>
      </div>

      {/* TAB 1: Approval Queue (Req 63, 56) */}
      {activeTab === 'queue' && (
        <div>
          {/* Subfilters */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
            {['ALL', 'PENDING', 'APPROVED', 'AI_GENERATED', 'STOCK_LICENSED'].map((f) => (
              <button
                key={f}
                className={`btn btn-sm ${filterType === f ? 'btn-primary' : 'btn-ghost'}`}
                style={{ fontSize: 11 }}
                onClick={() => setFilterType(f)}
              >
                {f.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-6)' }}>
            {/* Candidate List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {filteredCandidates.map((cand) => (
                <div
                  key={cand.id}
                  className="card"
                  onClick={() => setSelectedCandidate(cand)}
                  style={{
                    cursor: 'pointer',
                    border: selectedCandidate?.id === cand.id ? '2px solid var(--color-sage-primary)' : '1px solid var(--color-border)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', gap: 16 }}>
                    {/* Thumbnail */}
                    <div
                      style={{
                        width: 140,
                        height: 95,
                        borderRadius: 'var(--radius-sm)',
                        backgroundImage: `url(${cand.imageUrl})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        flexShrink: 0,
                        border: '1px solid var(--color-border-soft)',
                      }}
                    />

                    {/* Metadata */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                            <span className="badge badge-sage" style={{ fontSize: 10 }}>
                              {cand.visualType.replace('_', ' ')}
                            </span>
                            <span
                              className={`badge ${
                                cand.sourceType === 'AI_GENERATED'
                                  ? 'badge-cream'
                                  : cand.sourceType === 'STOCK_LICENSED'
                                  ? 'badge-success'
                                  : 'badge-info'
                              }`}
                              style={{ fontSize: 10 }}
                            >
                              {cand.sourceType.replace('_', ' ')}
                            </span>
                            {cand.status === 'APPROVED' ? (
                              <span className="badge badge-success" style={{ fontSize: 10 }}>Approved</span>
                            ) : (
                              <span className="badge badge-warning" style={{ fontSize: 10 }}>Pending Review</span>
                            )}
                          </div>
                          <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{cand.section}</h4>
                          <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{cand.title}</span>
                        </div>

                        {/* Quality Ring */}
                        <ScoreRing value={cand.qualityScore} size={44} strokeWidth={4} />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, fontSize: 11, color: 'var(--color-text-secondary)' }}>
                        <span>Source: <strong>{cand.provider}</strong></span>
                        <span>SEO Slug: <code>{cand.seoFilename}</code></span>
                        <span>{cand.dimensions}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12, borderTop: '1px solid var(--color-border-soft)', paddingTop: 10 }}>
                    {cand.status !== 'APPROVED' && (
                      <button
                        className="btn btn-primary btn-sm"
                        style={{ fontSize: 11 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApprove(cand.id);
                        }}
                      >
                        ✓ Approve Visual
                      </button>
                    )}
                    <button
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: 11 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        alert(`Regenerating visual with new contextual prompt variation...`);
                      }}
                    >
                      ↻ Regenerate
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      style={{ fontSize: 11 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Searching alternative licensed sources on Unsplash & Pexels...');
                      }}
                    >
                      🔍 Search Another
                    </button>
                    {cand.status !== 'REJECTED' && (
                      <button
                        className="btn btn-ghost btn-sm"
                        style={{ fontSize: 11, color: 'var(--color-error)' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReject(cand.id);
                        }}
                      >
                        ✕ Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Provenance & Quality Inspector (Req 56, 65, 66) */}
            {selectedCandidate && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {/* Large Preview */}
                <div className="card">
                  <h3 style={{ margin: '0 0 var(--space-3) 0', fontSize: 16, fontFamily: 'Playfair Display, serif' }}>
                    Visual Inspector & Provenance
                  </h3>

                  <div
                    style={{
                      width: '100%',
                      height: 220,
                      borderRadius: 'var(--radius-md)',
                      backgroundImage: `url(${selectedCandidate.imageUrl})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      marginBottom: 'var(--space-4)',
                      border: '1px solid var(--color-border)',
                    }}
                  />

                  {/* 10-Point AI Quality Assessment (Req 56) */}
                  <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    AI Image Quality Checker (Threshold: 85/100)
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                    <div style={{ background: 'var(--surface-app)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', fontSize: 12 }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Relevance: </span>
                      <strong>{selectedCandidate.relevanceScore}%</strong>
                    </div>
                    <div style={{ background: 'var(--surface-app)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', fontSize: 12 }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Realism: </span>
                      <strong>{selectedCandidate.realismScore}%</strong>
                    </div>
                    <div style={{ background: 'var(--surface-app)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', fontSize: 12 }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Composition: </span>
                      <strong>92%</strong>
                    </div>
                    <div style={{ background: 'var(--surface-app)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', fontSize: 12 }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>Zero Artifacts: </span>
                      <strong>{selectedCandidate.artifactsScore}%</strong>
                    </div>
                  </div>

                  {/* Licensing & Legal Provenance (Req 53, 54, 65) */}
                  <div style={{ borderTop: '1px solid var(--color-border-soft)', paddingTop: 12 }}>
                    <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>License & Provenance</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
                      <div>License: <strong>{selectedCandidate.license}</strong></div>
                      <div>
                        Status:{' '}
                        {selectedCandidate.licenseVerified ? (
                          <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>✓ Verified for Commercial Use</span>
                        ) : (
                          <span style={{ color: 'var(--color-warning)', fontWeight: 600 }}>⚠ License Not Verified (Human Review Required)</span>
                        )}
                      </div>
                      {selectedCandidate.attributionRequired && (
                        <div style={{ background: 'var(--color-warning-bg)', padding: '6px 8px', borderRadius: 4, marginTop: 4 }}>
                          Attribution Required: <em>{selectedCandidate.attributionText}</em>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Contextual Prompt Used (Req 55, 57) */}
                  {selectedCandidate.promptUsed && (
                    <div style={{ borderTop: '1px solid var(--color-border-soft)', paddingTop: 12, marginTop: 12 }}>
                      <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Contextual Generation Prompt</h4>
                      <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>
                        &ldquo;{selectedCandidate.promptUsed}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Image Decision Workflow Studio (Req 51, 66) */}
      {activeTab === 'workflow' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          <div className="card">
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, marginBottom: 8 }}>
              Automated Visual Decision Pipeline
            </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              Enter a section heading or topic to trigger the intelligent decision engine. It evaluates whether diagrams, real photographs, or infographics are best, and checks existing media before generating.
            </p>

            <form onSubmit={handleSimulateDecision} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div>
                <label className="label">Blog Section Heading / Topic</label>
                <input
                  className="input"
                  value={plannerSection}
                  onChange={(e) => setPlannerSection(e.target.value)}
                  placeholder="e.g. How Blockchain Transactions Work"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                <div>
                  <label className="label">Primary Country / GEO Context</label>
                  <input className="input" defaultValue="Gujarat, India" />
                </div>
                <div>
                  <label className="label">Quality Threshold</label>
                  <select className="select" defaultValue="85">
                    <option value="80">80% (Permissive)</option>
                    <option value="85">85% (Recommended)</option>
                    <option value="90">90% (Strict Studio)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={planning} style={{ marginTop: 8 }}>
                {planning ? 'Analyzing Context...' : '✦ Run Visual Planner'}
              </button>
            </form>

            {plannerResult && (
              <div style={{ marginTop: 'var(--space-5)', padding: 'var(--space-4)', background: 'var(--surface-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span className="badge badge-success">Decision Ready</span>
                  <span className="badge badge-sage">Recommended: {plannerResult.visualType}</span>
                </div>
                <p style={{ fontSize: 13, margin: '6px 0', color: 'var(--color-text-primary)' }}>
                  <strong>Reasoning:</strong> {plannerResult.reasoning}
                </p>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 8 }}>
                  <strong>Engine Prompt:</strong> <em>{plannerResult.recommendedPrompt}</em>
                </div>
              </div>
            )}
          </div>

          {/* Visual Architecture Diagram (Req 66) */}
          <div className="card" style={{ background: 'var(--surface-app)', border: '1px solid var(--color-border)' }}>
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, marginBottom: 12 }}>
              Smart Image Architecture (Req 66)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12 }}>
              <div style={{ padding: 10, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--color-border-soft)' }}>
                <strong>1. Content Analysis:</strong> Section context, technical complexity, search intent.
              </div>
              <div style={{ padding: 10, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--color-border-soft)' }}>
                <strong>2. Visual Planner:</strong> Selects from 13 visual types (Diagram vs Infographic vs Photograph).
              </div>
              <div style={{ padding: 10, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--color-border-soft)' }}>
                <strong>3. Tri-Branch Source Discovery:</strong> Existing Media $\rightarrow$ Approved Licensed Stock $\rightarrow$ Contextual AI Generation.
              </div>
              <div style={{ padding: 10, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--color-border-soft)' }}>
                <strong>4. Quality Check & Gate:</strong> 10-point inspection (score $\ge 85$).
              </div>
              <div style={{ padding: 10, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--color-border-soft)' }}>
                <strong>5. Human Approval:</strong> 1-click Approve, Regenerate, Search Alternative.
              </div>
              <div style={{ padding: 10, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--color-border-soft)' }}>
                <strong>6. SEO & Storage:</strong> Clean slug WebP conversion, responsive sizes, CDN distribution.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Cost & Provenance Registry (Req 64, 65) */}
      {activeTab === 'cost' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="card">
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, marginBottom: 8 }}>
              Image Cost Control & Budget Monitor
            </h3>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              Monitors generative API costs, licensed asset downloads, and budget ceilings across websites.
            </p>

            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Current Value</th>
                    <th>Benchmark / Target</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Total AI Images Synthesized</td>
                    <td>42 Images</td>
                    <td>—</td>
                    <td><span className="badge badge-sage">Active</span></td>
                  </tr>
                  <tr>
                    <td>Duplicate / Semantic Reuses</td>
                    <td>18 Images</td>
                    <td>Min. 25% reuse goal</td>
                    <td><span className="badge badge-success">30% Reuse Rate</span></td>
                  </tr>
                  <tr>
                    <td>Cumulative Image Cost</td>
                    <td>$1.68 USD</td>
                    <td>$25.00 Monthly Ceiling</td>
                    <td><span className="badge badge-success">Well Within Budget</span></td>
                  </tr>
                  <tr>
                    <td>Cost per Blog Article</td>
                    <td>$0.12 / blog</td>
                    <td>&lt; $0.50 target</td>
                    <td><span className="badge badge-success">Optimal (76% below cap)</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
