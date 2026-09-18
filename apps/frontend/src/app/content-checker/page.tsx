'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ScoreRing from '@/components/ui/ScoreRing';

// ── Mock result data ─────────────────────────────────────────────────────────
const mockAnalysisResult = {
  aiProbability: 72,
  aiConfidence: 'Medium',
  aiAssessment: 'The content contains several patterns commonly associated with AI-generated writing, including repetitive sentence structures and generic introductions.',
  seoScore: 86,
  qualityScore: 84,
  readabilityScore: 82,
  factScore: 89,
  brandVoiceScore: 92,
  similarityScore: 22,
  overallScore: 84,
  intentMatch: 91,
  citationCoverage: 64,
  issues: [
    { id: 1, category: 'HIGH', type: 'CITATION', title: 'Missing supporting source', description: 'Claim in paragraph 3 lacks a verifiable source.', offset: 450 },
    { id: 2, category: 'MEDIUM', type: 'AI_PATTERN', title: 'Repeated phrase detected', description: '"It\'s important to note" used 4 times.', offset: 220 },
    { id: 3, category: 'MEDIUM', type: 'KEYWORD', title: 'Keyword appears too frequently', description: 'Target keyword density is 3.8% — above recommended 2.5%.', offset: 180 },
    { id: 4, category: 'LOW', type: 'READABILITY', title: 'Paragraph is too long', description: 'Paragraph 5 contains 215 words — split for better readability.', offset: 680 },
  ],
  patterns: [
    { name: 'Repetitive sentence structures', detected: true, severity: 'medium' },
    { name: 'Generic introductions', detected: true, severity: 'high' },
    { name: 'Overuse of transition phrases', detected: true, severity: 'medium' },
    { name: 'Predictable conclusions', detected: false, severity: 'low' },
    { name: 'Lack of specific examples', detected: true, severity: 'high' },
    { name: 'Uniform writing style', detected: true, severity: 'medium' },
    { name: 'Keyword repetition', detected: false, severity: 'low' },
  ],
  sectionScores: [
    { index: 0, label: 'Introduction', score: 78, level: 'high' },
    { index: 1, label: 'Section 1', score: 45, level: 'low' },
    { index: 2, label: 'Section 2', score: 65, level: 'medium' },
    { index: 3, label: 'Section 3', score: 82, level: 'high' },
    { index: 4, label: 'Conclusion', score: 55, level: 'medium' },
  ],
};

type Tab = 'report' | 'ai' | 'seo' | 'facts' | 'issues';

function IssueCategoryBadge({ category }: { category: string }) {
  const map: Record<string, { cls: string; label: string }> = {
    CRITICAL: { cls: 'badge-error', label: 'Critical' },
    HIGH:     { cls: 'badge-warning', label: 'High' },
    MEDIUM:   { cls: 'badge-sage', label: 'Medium' },
    LOW:      { cls: 'badge-cream', label: 'Low' },
  };
  const { cls, label } = map[category] || { cls: 'badge-cream', label: category };
  return <span className={`badge ${cls}`}>{label}</span>;
}

function ScoreRow({ label, value, maxVal = 100 }: { label: string; value: number; maxVal?: number }) {
  return (
    <div style={{ marginBottom: 'var(--space-4)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{value}{maxVal === 100 ? '%' : `/${maxVal}`}</span>
      </div>
      <div className="score-bar-track">
        <div
          className={`score-bar-fill ${value < 60 ? 'error' : value < 75 ? 'warning' : ''}`}
          style={{ width: `${(value / maxVal) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function ContentCheckerPage() {
  const [content, setContent] = useState('');
  const [activeTab, setActiveTab] = useState<'paste' | 'url'>('paste');
  const [url, setUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof mockAnalysisResult | null>(null);
  const [resultTab, setResultTab] = useState<Tab>('report');
  const [primaryKeyword, setPrimaryKeyword] = useState('');

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

  const handleAnalyze = async () => {
    if (!content.trim() && !url.trim()) return;
    setAnalyzing(true);

    // Simulate API call
    await new Promise((r) => setTimeout(r, 2500));
    setResult(mockAnalysisResult);
    setAnalyzing(false);
    setResultTab('report');
  };

  return (
    <DashboardLayout
      title="AI Content Checker"
      actions={
        result ? (
          <button className="btn btn-ghost btn-sm" onClick={() => setResult(null)}>
            ← New Check
          </button>
        ) : undefined
      }
    >
      {!result ? (
        /* ── Input Phase ─────────────────────────────────────────────── */
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="page-header" style={{ textAlign: 'center' }}>
            <h1 className="page-title">AI Content Checker</h1>
            <p className="page-subtitle">
              Analyze your content for AI patterns, SEO, quality, facts, and readability.
            </p>
          </div>

          <div className="card" style={{ borderRadius: 'var(--radius-2xl)' }}>
            <div className="card-body" style={{ padding: 'var(--space-8)' }}>
              {/* Input Type Tabs */}
              <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
                <button className={`tab ${activeTab === 'paste' ? 'active' : ''}`} onClick={() => setActiveTab('paste')}>
                  Paste Content
                </button>
                <button className={`tab ${activeTab === 'url' ? 'active' : ''}`} onClick={() => setActiveTab('url')}>
                  Import URL
                </button>
              </div>

              {activeTab === 'paste' ? (
                <div className="form-group">
                  <label className="label" htmlFor="content-input">Blog Content</label>
                  <textarea
                    id="content-input"
                    className="input textarea"
                    style={{ minHeight: 280, resize: 'vertical', lineHeight: 1.7 }}
                    placeholder="Paste your blog content here... Minimum 100 words for accurate analysis."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                  <div className="form-hint" style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Minimum 100 words recommended</span>
                    <span style={{ fontWeight: 600, color: wordCount >= 100 ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
                      {wordCount} words
                    </span>
                  </div>
                </div>
              ) : (
                <div className="form-group">
                  <label className="label" htmlFor="url-input">Article URL</label>
                  <input
                    id="url-input"
                    className="input"
                    type="url"
                    placeholder="https://example.com/your-blog-post"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                  <p className="form-hint">We&apos;ll fetch and extract the article content automatically.</p>
                </div>
              )}

              <div className="form-group">
                <label className="label" htmlFor="keyword-input">Primary Keyword <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></label>
                <input
                  id="keyword-input"
                  className="input"
                  type="text"
                  placeholder="e.g., content marketing strategy"
                  value={primaryKeyword}
                  onChange={(e) => setPrimaryKeyword(e.target.value)}
                />
                <p className="form-hint">Used for targeted SEO analysis</p>
              </div>

              <button
                id="analyze-btn"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleAnalyze}
                disabled={analyzing || (!content.trim() && !url.trim())}
              >
                {analyzing ? (
                  <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Analyzing content...</>
                ) : (
                  '◆ Analyze Content'
                )}
              </button>

              {/* Analysis types */}
              <div style={{
                display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap',
                marginTop: 'var(--space-5)', justifyContent: 'center',
              }}>
                {['AI Detection', 'SEO Score', 'Quality', 'Fact Check', 'Similarity', 'Brand Voice', 'Citations'].map((t) => (
                  <span key={t} className="badge badge-cream">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Note about AI detection */}
          <div style={{
            marginTop: 'var(--space-5)', padding: 'var(--space-4) var(--space-5)',
            background: 'var(--color-info-bg)', borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(122,158,142,0.2)',
          }}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-info)', margin: 0, lineHeight: 1.6 }}>
              <strong>Important:</strong> AI detection results are likelihood assessments only and cannot definitively prove authorship.
              Plagiarism results use vector similarity — external verification is separate and requires additional configuration.
            </p>
          </div>
        </div>
      ) : (
        /* ── Results Phase ───────────────────────────────────────── */
        <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'start', flexWrap: 'wrap' }}>
          {/* Left: Results Tabs */}
          <div style={{ flex: '1 1 500px', minWidth: 0 }}>
            {/* Overall Score Banner */}
            <div className="card" style={{ marginBottom: 'var(--space-5)', borderRadius: 'var(--radius-xl)' }}>
              <div className="card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
                  <ScoreRing value={result.overallScore} size={80} strokeWidth={7} label="Overall Score" />
                  <div className="grid-stats" style={{ flex: 1, minWidth: 220 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {100 - result.aiProbability}%
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 500 }}>Human-like</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {result.seoScore}
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 500 }}>SEO Score</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {result.qualityScore}
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 500 }}>Quality</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        {result.factScore}%
                      </div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 500 }}>Fact Score</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs" style={{ marginBottom: 'var(--space-5)' }}>
              {([
                ['report', 'Full Report'],
                ['ai', 'AI Analysis'],
                ['seo', 'SEO'],
                ['facts', 'Facts'],
                ['issues', `Issues (${result.issues.length})`],
              ] as [Tab, string][]).map(([t, label]) => (
                <button key={t} className={`tab ${resultTab === t ? 'active' : ''}`} onClick={() => setResultTab(t)}>
                  {label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {resultTab === 'report' && (
              <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
                <div className="card-header">
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Content Analysis Report</span>
                  <button className="btn btn-ghost btn-sm">Export PDF</button>
                </div>
                <div className="card-body">
                  <ScoreRow label="AI Content Likelihood" value={result.aiProbability} />
                  <ScoreRow label="Content Quality" value={result.qualityScore} />
                  <ScoreRow label="SEO Score" value={result.seoScore} />
                  <ScoreRow label="Readability" value={result.readabilityScore} />
                  <ScoreRow label="Search Intent Match" value={result.intentMatch} />
                  <ScoreRow label="Fact Verification" value={result.factScore} />
                  <ScoreRow label="Citation Coverage" value={result.citationCoverage} />
                  <ScoreRow label="Brand Voice Match" value={result.brandVoiceScore} />
                  <div style={{
                    marginTop: 'var(--space-5)', padding: 'var(--space-4)',
                    background: 'var(--surface-panel)', borderRadius: 'var(--radius-lg)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>Overall Content Score</span>
                    <span style={{
                      fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)',
                      fontWeight: 700, color: 'var(--color-text-primary)',
                    }}>
                      {result.overallScore}/100
                    </span>
                  </div>
                </div>
              </div>
            )}

            {resultTab === 'ai' && (
              <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
                <div className="card-header">
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>AI Writing Pattern Analysis</span>
                  <span className="badge badge-warning">Likelihood Assessment Only</span>
                </div>
                <div className="card-body">
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-6)',
                    marginBottom: 'var(--space-6)', padding: 'var(--space-5)',
                    background: 'var(--surface-panel)', borderRadius: 'var(--radius-lg)',
                  }}>
                    <ScoreRing value={result.aiProbability} size={80} color="#A0584A" label="AI Likelihood" />
                    <div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 8, lineHeight: 1.6 }}>
                        {result.aiAssessment}
                      </div>
                      <span className="badge badge-warning">Confidence: {result.aiConfidence}</span>
                    </div>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)' }}>
                    Pattern Detection
                  </h3>
                  {result.patterns.map((p) => (
                    <div key={p.name} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: 'var(--space-3) 0',
                      borderBottom: '1px solid var(--color-border-soft)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                        <span style={{ fontSize: 14, color: p.detected ? 'var(--color-error)' : 'var(--color-success)' }}>
                          {p.detected ? '●' : '○'}
                        </span>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{p.name}</span>
                      </div>
                      {p.detected && (
                        <span className={`badge ${p.severity === 'high' ? 'badge-error' : p.severity === 'medium' ? 'badge-warning' : 'badge-sage'}`}>
                          {p.severity}
                        </span>
                      )}
                    </div>
                  ))}

                  <div style={{
                    marginTop: 'var(--space-5)', padding: 'var(--space-4)',
                    background: 'var(--color-info-bg)', borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(122,158,142,0.2)',
                  }}>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-info)', margin: 0, lineHeight: 1.6 }}>
                      This is an AI-likelihood assessment only. Results do not constitute proof of AI authorship. AI detection is not a definitive science.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {resultTab === 'seo' && (
              <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
                <div className="card-header">
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>SEO Analysis</span>
                  <ScoreRing value={result.seoScore} size={48} strokeWidth={4} />
                </div>
                <div className="card-body">
                  <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
                    {[
                      { label: 'SEO Score', value: result.seoScore },
                      { label: 'Readability', value: result.readabilityScore },
                      { label: 'Intent Match', value: result.intentMatch },
                      { label: 'Citation Coverage', value: result.citationCoverage },
                    ].map((s) => (
                      <div key={s.label} style={{
                        padding: 'var(--space-4)', background: 'var(--surface-panel)',
                        borderRadius: 'var(--radius-lg)', textAlign: 'center',
                      }}>
                        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 700 }}>
                          {s.value}
                        </div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{
                    padding: 'var(--space-4)', background: 'var(--color-warning-bg)',
                    borderRadius: 'var(--radius-md)', border: '1px solid rgba(196,162,101,0.2)',
                  }}>
                    <p style={{ fontSize: 'var(--text-sm)', color: '#8A6830', margin: 0 }}>
                      ⚠ External plagiarism verification is not configured. Connect an external service in Settings for full plagiarism checking.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {resultTab === 'facts' && (
              <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
                <div className="card-header">
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Fact Check Results</span>
                  <ScoreRing value={result.factScore} size={48} strokeWidth={4} />
                </div>
                <div className="card-body">
                  {[
                    { claim: 'AI generates 30% of online content as of 2024', status: 'NEEDS_VERIFICATION', confidence: 60 },
                    { claim: 'Google processes 8.5 billion searches per day', status: 'VERIFIED', confidence: 95 },
                    { claim: 'Content marketing generates 3x more leads than outbound', status: 'LIKELY_CORRECT', confidence: 78 },
                    { claim: 'Average blog post length increased to 1,400 words', status: 'VERIFIED', confidence: 88 },
                  ].map((c, i) => (
                    <div key={i} style={{
                      padding: 'var(--space-4)', marginBottom: 'var(--space-3)',
                      border: '1px solid var(--color-border-soft)', borderRadius: 'var(--radius-lg)',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-3)', marginBottom: 8 }}>
                        <p style={{
                          fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)',
                          fontWeight: 500, margin: 0, flex: 1, lineHeight: 1.5,
                        }}>
                          &ldquo;{c.claim}&rdquo;
                        </p>
                        <span className={`badge ${
                          c.status === 'VERIFIED' ? 'badge-success' :
                          c.status === 'LIKELY_CORRECT' ? 'badge-sage' :
                          c.status === 'NEEDS_VERIFICATION' ? 'badge-warning' :
                          'badge-error'
                        }`} style={{ flexShrink: 0 }}>
                          {c.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        <div className="score-bar-track" style={{ flex: 1 }}>
                          <div className="score-bar-fill" style={{ width: `${c.confidence}%` }} />
                        </div>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', minWidth: 50 }}>
                          {c.confidence}% confidence
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resultTab === 'issues' && (
              <div>
                {result.issues.map((issue) => (
                  <div key={issue.id} className="issue-item">
                    <div className={`issue-severity-dot ${issue.category.toLowerCase()}`} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                          {issue.title}
                        </span>
                        <IssueCategoryBadge category={issue.category} />
                      </div>
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                        {issue.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Score Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', flex: '0 0 280px', minWidth: 260 }}>
            {/* Score Rings */}
            <div className="card">
              <div className="card-header">
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Scores</span>
              </div>
              <div className="card-body" style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: 'var(--space-4)',
                justifyItems: 'center',
              }}>
                <ScoreRing value={result.aiProbability} size={72} label="AI Pattern" color="#A0584A" />
                <ScoreRing value={result.seoScore} size={72} label="SEO Score" />
                <ScoreRing value={result.qualityScore} size={72} label="Quality" />
                <ScoreRing value={result.readabilityScore} size={72} label="Readability" />
                <ScoreRing value={result.factScore} size={72} label="Facts" />
                <ScoreRing value={result.brandVoiceScore} size={72} label="Brand Voice" />
              </div>
            </div>

            {/* Suggestions */}
            <div className="card card-sage">
              <div className="card-header">
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Top Suggestions</span>
              </div>
              <div className="card-body" style={{ padding: 'var(--space-4) var(--space-5)' }}>
                {[
                  { icon: '⚠', text: 'Add citation for AI statistics claim', color: 'var(--color-warning)' },
                  { icon: '◎', text: 'Reduce repetition of "It\'s important to note"', color: 'var(--color-sage-primary)' },
                  { icon: '◎', text: 'Lower keyword density from 3.8% to ~2%', color: 'var(--color-sage-primary)' },
                  { icon: '◎', text: 'Split paragraph 5 into two shorter sections', color: 'var(--color-sage-primary)' },
                  { icon: '✓', text: 'Great brand voice alignment!', color: 'var(--color-success)' },
                ].map((s, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start',
                    marginBottom: 'var(--space-3)', paddingBottom: 'var(--space-3)',
                    borderBottom: i < 4 ? '1px solid var(--color-cream-warm)' : 'none',
                  }}>
                    <span style={{ color: s.color, flexShrink: 0 }}>{s.icon}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                      {s.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section Scores */}
            <div className="card">
              <div className="card-header">
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>AI Pattern by Section</span>
              </div>
              <div className="card-body">
                {result.sectionScores.map((section) => (
                  <div key={section.index} style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                        {section.label}
                      </span>
                      <span className={`badge ${
                        section.level === 'high' ? 'badge-error' :
                        section.level === 'medium' ? 'badge-warning' : 'badge-sage'
                      }`} style={{ padding: '2px 8px', fontSize: 9 }}>
                        {section.level} AI
                      </span>
                    </div>
                    <div className="score-bar-track">
                      <div
                        className={`score-bar-fill ${section.level === 'high' ? 'error' : section.level === 'medium' ? 'warning' : ''}`}
                        style={{ width: `${section.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
