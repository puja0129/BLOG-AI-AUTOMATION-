'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface DocumentItem {
  id: string;
  title: string;
  fileType: 'PDF' | 'DOCX' | 'TXT' | 'CSV';
  category: 'Company Profile' | 'Case Study' | 'Technical Spec' | 'Product Catalog';
  chunks: number;
  tokens: number;
  uploadedAt: string;
  status: 'indexed' | 'processing' | 'pending';
}

interface ExperienceBlock {
  id: string;
  title: string;
  category: 'Incident Postmortem' | 'Customer Result' | 'Architecture Decision' | 'Field Experiment';
  summary: string;
  metrics: string;
  author: string;
  verified: boolean;
}

const SAMPLE_DOCS: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'Acme_Enterprise_Architecture_Guide_2026.pdf',
    fileType: 'PDF',
    category: 'Technical Spec',
    chunks: 48,
    tokens: 34200,
    uploadedAt: '2026-03-10',
    status: 'indexed',
  },
  {
    id: 'doc-2',
    title: 'Q4_Cloud_Migration_Case_Study_FinTech.docx',
    fileType: 'DOCX',
    category: 'Case Study',
    chunks: 24,
    tokens: 16800,
    uploadedAt: '2026-03-12',
    status: 'indexed',
  },
  {
    id: 'doc-3',
    title: 'Product_Catalog_USPs_and_Pricing_Matrix.txt',
    fileType: 'TXT',
    category: 'Product Catalog',
    chunks: 18,
    tokens: 11500,
    uploadedAt: '2026-03-14',
    status: 'indexed',
  },
  {
    id: 'doc-4',
    title: 'Brand_Voice_Guidelines_and_Terminology.pdf',
    fileType: 'PDF',
    category: 'Company Profile',
    chunks: 12,
    tokens: 8900,
    uploadedAt: '2026-03-15',
    status: 'indexed',
  },
];

const SAMPLE_EXPERIENCE_BLOCKS: ExperienceBlock[] = [
  {
    id: 'exp-1',
    title: 'Redis Cluster Split-Brain Incident & Recovery',
    category: 'Incident Postmortem',
    summary: 'During a cross-region AWS link flap, sentinel nodes formed a partition. We resolved this by enforcing min-replicas-to-write 2 and reducing down-after-milliseconds to 3000ms.',
    metrics: 'Prevented ~45 min outage, 0 data loss',
    author: 'DevOps Lead',
    verified: true,
  },
  {
    id: 'exp-2',
    title: 'Healthcare EHR Ingestion Optimization',
    category: 'Customer Result',
    summary: 'Refactored batch sync from REST polling to HTTP/2 streaming with snappy compression for Apex Health.',
    metrics: '91% payload reduction, p95 latency from 4.2s to 380ms',
    author: 'Principal Solutions Architect',
    verified: true,
  },
  {
    id: 'exp-3',
    title: 'Zero-Downtime PostgreSQL Partition Migration',
    category: 'Architecture Decision',
    summary: 'Migrated 80M audit log rows into monthly range partitions without read or write locking using logical replication.',
    metrics: 'Query execution time dropped from 1,200ms to 45ms',
    author: 'Database Architect',
    verified: true,
  },
];

export default function KnowledgeBasePage() {
  const [activeTab, setActiveTab] = useState<'docs' | 'profile' | 'experience' | 'tester'>('docs');
  const [docs, setDocs] = useState<DocumentItem[]>(SAMPLE_DOCS);
  const [experiences, setExperiences] = useState<ExperienceBlock[]>(SAMPLE_EXPERIENCE_BLOCKS);
  const [isUploading, setIsUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('How does Acme prevent cache stampedes under heavy traffic?');
  const [testResults, setTestResults] = useState<any[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [newExpModalOpen, setNewExpModalOpen] = useState(false);

  // New experience state
  const [newExpTitle, setNewExpTitle] = useState('');
  const [newExpSummary, setNewExpSummary] = useState('');
  const [newExpMetrics, setNewExpMetrics] = useState('');
  const [newExpCategory, setNewExpCategory] = useState<ExperienceBlock['category']>('Customer Result');

  // Company Profile State
  const [companyName, setCompanyName] = useState('Acme Technologies Inc.');
  const [industry, setIndustry] = useState('Enterprise Cloud Infrastructure & Distributed Systems');
  const [tagline, setTagline] = useState('Resilient, high-concurrency cloud backends built for scale.');
  const [usp1, setUsp1] = useState('Zero-downtime distributed failovers with automated split-brain prevention.');
  const [usp2, setUsp2] = useState('Sub-millisecond latency caching architecture with probabilistic pre-warming.');
  const [usp3, setUsp3] = useState('End-to-end SOC2 Type II compliance with automated audit logging.');
  const [toneVoice, setToneVoice] = useState('Direct, authoritative, conversational, and grounded in engineering telemetry. Avoid corporate buzzwords and generic claims.');

  const handleSimulateUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      const newDoc: DocumentItem = {
        id: `doc-${Date.now()}`,
        title: 'Q1_Infrastructure_Benchmark_Report.pdf',
        fileType: 'PDF',
        category: 'Technical Spec',
        chunks: 32,
        tokens: 21400,
        uploadedAt: new Date().toISOString().split('T')[0],
        status: 'indexed',
      };
      setDocs([newDoc, ...docs]);
      setIsUploading(false);
    }, 1200);
  };

  const handleTestSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setTestResults([
        {
          id: 'chunk-82',
          sourceDoc: 'Acme_Enterprise_Architecture_Guide_2026.pdf',
          similarity: 0.93,
          chunkText: 'Section 4.2 Cache Invalidation Patterns: To neutralize cache stampedes, Acme implements the XFetch probabilistic early expiration algorithm. When a worker computes that (delta * beta * -log(random())) exceeds remaining TTL, it initiates asynchronous cache pre-warming.',
          entities: ['XFetch Algorithm', 'Probabilistic Expiration', 'Redis Caching'],
        },
        {
          id: 'exp-1',
          sourceDoc: 'Incident Postmortem Vault',
          similarity: 0.89,
          chunkText: 'Redis Cluster Split-Brain Incident: Mutex distributed locking (cache-aside with Redlock) prevents concurrent origin DB hits during key re-generation, maintaining sub-15ms p99 latency.',
          entities: ['Mutex Locking', 'Redlock', 'Origin Contention'],
        },
      ]);
    }, 500);
  };

  const handleAddExperience = () => {
    if (!newExpTitle.trim()) return;
    const item: ExperienceBlock = {
      id: `exp-${Date.now()}`,
      title: newExpTitle,
      category: newExpCategory,
      summary: newExpSummary,
      metrics: newExpMetrics,
      author: 'Staff Architect',
      verified: true,
    };
    setExperiences([item, ...experiences]);
    setNewExpTitle('');
    setNewExpSummary('');
    setNewExpMetrics('');
    setNewExpModalOpen(false);
  };

  return (
    <DashboardLayout
      title="Company Profile & RAG Knowledge Vault"
      actions={
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setActiveTab('tester')}
          >
            🔍 Test Retrieval
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleSimulateUpload}
            disabled={isUploading}
          >
            {isUploading ? 'Vectorizing...' : '⬆ Upload Document'}
          </button>
        </div>
      }
    >
      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: 8,
        borderBottom: '1px solid var(--color-border)',
        paddingBottom: 'var(--space-3)',
        marginBottom: 'var(--space-6)',
      }}>
        {[
          { id: 'docs', label: 'Knowledge Documents', count: docs.length, icon: '📄' },
          { id: 'profile', label: 'Company Profile & USPs', icon: '🏢' },
          { id: 'experience', label: 'First-Hand Experience Vault', count: experiences.length, icon: '💡' },
          { id: 'tester', label: 'Semantic Retrieval Tester', icon: '🔎' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              fontSize: 13,
              fontWeight: activeTab === tab.id ? 600 : 500,
              background: activeTab === tab.id ? 'var(--color-cream-warm)' : 'transparent',
              border: activeTab === tab.id ? '1px solid var(--color-taupe-warm)' : '1px solid transparent',
              color: activeTab === tab.id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span style={{
                fontSize: 11,
                padding: '1px 6px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--surface-app)',
                color: 'var(--color-text-secondary)',
              }}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── 1. KNOWLEDGE DOCUMENTS TAB ────────────────────────────────────────── */}
      {activeTab === 'docs' && (
        <div>
          {/* Summary Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Indexed Documents</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, marginTop: 4 }}>{docs.length} Files</div>
              <div style={{ fontSize: 11, color: 'var(--color-success)', marginTop: 2 }}>100% Vectorized</div>
            </div>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Embeddings & Chunks</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, marginTop: 4 }}>
                {docs.reduce((sum, d) => sum + d.chunks, 0)} Chunks
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>1536-dim OpenAI Ada / text-embedding-3</div>
            </div>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Total Indexed Tokens</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, marginTop: 4 }}>
                {docs.reduce((sum, d) => sum + d.tokens, 0).toLocaleString()}
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>Available to all writing agents</div>
            </div>
            <div className="card" style={{ padding: 'var(--space-4)' }}>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>Claim Citation Engine</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, marginTop: 4, color: 'var(--color-success)' }}>Active</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginTop: 2 }}>Reliability scoring enabled</div>
            </div>
          </div>

          {/* Upload Area / Dropzone */}
          <div
            onClick={handleSimulateUpload}
            style={{
              padding: '24px',
              border: '2px dashed var(--color-border-strong)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--surface-card)',
              textAlign: 'center',
              cursor: 'pointer',
              marginBottom: 'var(--space-6)',
              transition: 'all 0.2s ease',
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>📁</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)' }}>
              Drag & Drop Company Documents, Whitepapers, or Case Studies
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
              Supports PDF, DOCX, TXT, CSV, and Markdown. Automatically parsed into semantic chunks for real human citation.
            </div>
          </div>

          {/* Documents Table */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--surface-app)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Document Title</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Type</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Category</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Semantic Chunks</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Tokens</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>Status</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {docs.map((doc) => (
                  <tr key={doc.id} style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      📄 {doc.title}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className="badge badge-sage" style={{ fontSize: 10 }}>{doc.fileType}</span>
                    </td>
                    <td style={{ padding: '12px 16px', color: 'var(--color-text-secondary)' }}>
                      {doc.category}
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>
                      {doc.chunks}
                    </td>
                    <td style={{ padding: '12px 16px', color: 'var(--color-text-secondary)' }}>
                      {doc.tokens.toLocaleString()}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        fontSize: 11, fontWeight: 600, color: 'var(--color-success)',
                      }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-success)' }} />
                        Indexed
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery(`Inspect citations from ${doc.title}`);
                          setActiveTab('tester');
                          handleTestSearch();
                        }}
                        className="btn btn-ghost btn-sm"
                        style={{ fontSize: 11, marginRight: 6 }}
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => setDocs(docs.filter(d => d.id !== doc.id))}
                        className="btn btn-ghost btn-sm"
                        style={{ fontSize: 11, color: 'var(--color-error)' }}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── 2. COMPANY PROFILE & USPS TAB ────────────────────────────────────── */}
      {activeTab === 'profile' && (
        <div style={{ maxWidth: 860 }}>
          <div className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
              Company Positioning & Entity Knowledge
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 20 }}>
              The AI content generator reads these core attributes to position your brand naturally, without exaggerations, fluff, or boilerplate slogans.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Company Legal / Brand Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="input"
                  style={{ width: '100%', padding: '8px 12px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Core Industry / Niche</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="input"
                  style={{ width: '100%', padding: '8px 12px' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>One-Sentence Elevator Pitch / Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="input"
                style={{ width: '100%', padding: '8px 12px' }}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 8 }}>
                Unique Selling Propositions (USPs) & Concrete Proof Points
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <input
                  type="text"
                  value={usp1}
                  onChange={(e) => setUsp1(e.target.value)}
                  className="input"
                  style={{ width: '100%', padding: '8px 12px' }}
                  placeholder="USP 1"
                />
                <input
                  type="text"
                  value={usp2}
                  onChange={(e) => setUsp2(e.target.value)}
                  className="input"
                  style={{ width: '100%', padding: '8px 12px' }}
                  placeholder="USP 2"
                />
                <input
                  type="text"
                  value={usp3}
                  onChange={(e) => setUsp3(e.target.value)}
                  className="input"
                  style={{ width: '100%', padding: '8px 12px' }}
                  placeholder="USP 3"
                />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Brand Tone of Voice & Style Constraints
              </label>
              <textarea
                value={toneVoice}
                onChange={(e) => setToneVoice(e.target.value)}
                rows={4}
                className="input"
                style={{ width: '100%', padding: '8px 12px', fontSize: 13, lineHeight: 1.5 }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => alert('Company profile saved and synced with writing agents.')}
              >
                Save Profile Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 3. FIRST-HAND EXPERIENCE VAULT TAB ─────────────────────────────────── */}
      {activeTab === 'experience' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700 }}>
                First-Hand Experience & Practitioner Proof Vault
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
                Google Information Gain & E-E-A-T reward authentic, practitioner-level observations. Store real client quotes, project stats, and field tests here.
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setNewExpModalOpen(true)}
            >
              + Add Experience Block
            </button>
          </div>

          {/* Experience Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 'var(--space-4)' }}>
            {experiences.map((exp) => (
              <div key={exp.id} className="card" style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <span className="badge badge-warm" style={{ fontSize: 10 }}>{exp.category}</span>
                  <span style={{ fontSize: 11, color: 'var(--color-success)', fontWeight: 600 }}>✓ Verified</span>
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>
                  {exp.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5, flex: 1, marginBottom: 12 }}>
                  {exp.summary}
                </div>
                <div style={{
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--surface-app)',
                  border: '1px solid var(--color-border-soft)',
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  marginBottom: 10,
                }}>
                  📊 Metric: {exp.metrics}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'var(--color-text-muted)' }}>
                  <span>Source: {exp.author}</span>
                  <button
                    type="button"
                    onClick={() => setExperiences(experiences.filter(e => e.id !== exp.id))}
                    style={{ background: 'none', border: 'none', color: 'var(--color-error)', cursor: 'pointer', fontSize: 11 }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Experience Modal */}
          {newExpModalOpen && (
            <div style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(38, 49, 38, 0.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 1000, backdropFilter: 'blur(3px)', padding: 20,
            }}>
              <div style={{
                background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)', width: '100%', maxWidth: 540,
                padding: 24, boxShadow: 'var(--shadow-xl)',
              }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
                  Add First-Hand Experience Observation
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
                  Add a real incident, architecture outcome, or client metric for the AI to weave in naturally.
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Observation Title</label>
                  <input
                    type="text"
                    value={newExpTitle}
                    onChange={(e) => setNewExpTitle(e.target.value)}
                    placeholder="e.g. AWS Multi-Region Link Flap Mitigation"
                    className="input"
                    style={{ width: '100%', padding: '8px 12px' }}
                  />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Category</label>
                  <select
                    value={newExpCategory}
                    onChange={(e) => setNewExpCategory(e.target.value as any)}
                    className="input"
                    style={{ width: '100%', padding: '8px 12px' }}
                  >
                    <option value="Incident Postmortem">Incident Postmortem</option>
                    <option value="Customer Result">Customer Result</option>
                    <option value="Architecture Decision">Architecture Decision</option>
                    <option value="Field Experiment">Field Experiment</option>
                  </select>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Observation / Context</label>
                  <textarea
                    rows={3}
                    value={newExpSummary}
                    onChange={(e) => setNewExpSummary(e.target.value)}
                    placeholder="What happened? What technical solution did the team deploy?"
                    className="input"
                    style={{ width: '100%', padding: '8px 12px', fontSize: 12 }}
                  />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Measurable Result / Metrics</label>
                  <input
                    type="text"
                    value={newExpMetrics}
                    onChange={(e) => setNewExpMetrics(e.target.value)}
                    placeholder="e.g. 91% payload reduction, p99 drop from 4.2s to 380ms"
                    className="input"
                    style={{ width: '100%', padding: '8px 12px' }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <button type="button" onClick={() => setNewExpModalOpen(false)} className="btn btn-ghost btn-sm">
                    Cancel
                  </button>
                  <button type="button" onClick={handleAddExperience} className="btn btn-primary btn-sm">
                    Save to Vault
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── 4. SEMANTIC RETRIEVAL TESTER TAB ────────────────────────────────── */}
      {activeTab === 'tester' && (
        <div style={{ maxWidth: 860 }}>
          <div className="card" style={{ padding: 'var(--space-5)', marginBottom: 'var(--space-6)' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
              Semantic Query Tester
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Test how the AI RAG retriever finds relevant chunks, citations, and experience blocks from your company vault.
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask a technical or brand question..."
                className="input"
                style={{ flex: 1, padding: '10px 14px', fontSize: 13 }}
              />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleTestSearch}
                disabled={isSearching}
                style={{ padding: '10px 20px' }}
              >
                {isSearching ? 'Searching...' : 'Run Query'}
              </button>
            </div>
          </div>

          {/* Query Results */}
          {testResults && (
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: 12 }}>
                Retrieved Context & Source Citations ({testResults.length} Chunks Matched)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {testResults.map((res) => (
                  <div key={res.id} className="card" style={{ padding: 'var(--space-4)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-primary)' }}>
                        📄 {res.sourceDoc}
                      </span>
                      <span style={{
                        fontSize: 11, fontWeight: 700, color: 'var(--color-success)',
                        padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--color-success-bg)',
                      }}>
                        Similarity: {Math.round(res.similarity * 100)}%
                      </span>
                    </div>

                    <div style={{ fontSize: 13, color: 'var(--color-text-primary)', lineHeight: 1.5, marginBottom: 10, background: 'var(--surface-app)', padding: 12, borderRadius: 'var(--radius-sm)' }}>
                      &ldquo;{res.chunkText}&rdquo;
                    </div>

                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {res.entities.map((e: string) => (
                        <span key={e} className="badge badge-sage" style={{ fontSize: 10 }}>{e}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
