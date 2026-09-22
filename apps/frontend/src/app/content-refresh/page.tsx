'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface RefreshCandidate {
  id: string;
  title: string;
  publishedAgeMonths: number;
  trafficDropPct: number;
  rankingDrop: number;
  currentRanking: number;
  recommendations: string[];
  status: 'NEEDS_UPDATE' | 'SCHEDULED' | 'REFRESHED';
}

const mockRefreshArticles: RefreshCandidate[] = [
  {
    id: 'art-1',
    title: 'Top AI Tools for Marketers (2023 Edition)',
    publishedAgeMonths: 18,
    trafficDropPct: 42,
    rankingDrop: 8,
    currentRanking: 14,
    recommendations: [
      'Update 2023 statistics with latest 2025 benchmarks',
      'Replace deprecated tool mentions with active platforms',
      'Add 4 missing FAQ schema accordion questions',
      'Replace outdated stock photos with fresh context-specific diagrams',
    ],
    status: 'NEEDS_UPDATE',
  },
  {
    id: 'art-2',
    title: 'Beginners Guide to Headless CMS Architecture',
    publishedAgeMonths: 14,
    trafficDropPct: 28,
    rankingDrop: 5,
    currentRanking: 9,
    recommendations: [
      'Add Next.js 14 App Router server action examples',
      'Update internal links to new keyword clusters',
      'Improve title tag CTR with current year modifier',
    ],
    status: 'NEEDS_UPDATE',
  },
];

const mockCannibalization = [
  {
    keyword: 'Best CRM Software for Startups',
    competingArticles: [
      { id: 'c-1', title: 'Best CRM Software for Early Stage Companies', url: '/blog/best-crm-startups' },
      { id: 'c-2', title: 'Top CRM Software Options in 2025', url: '/blog/top-crm-software' },
      { id: 'c-3', title: 'CRM Software Comparison & Features', url: '/blog/crm-comparison' },
    ],
    sharedIntent: 'Commercial Search Intent',
    suggestedAction: 'MERGE',
    reasoning: 'Articles c-1 and c-2 split page authority. Merge into single comprehensive pillar guide with 301 redirect.',
  },
];

const mockBrokenLinks = [
  { id: 'bl-1', url: 'https://external-stats.io/report-2022.pdf', blogTitle: 'Top AI Tools for Marketers', statusCode: 404, linkType: 'External', suggestedFix: 'Replace with 2025 Gartner Benchmark URL' },
  { id: 'bl-2', url: 'https://blog.acme.io/old-author-bio', blogTitle: 'Understanding E-E-A-T', statusCode: 301, linkType: 'Internal Redirect', suggestedFix: 'Update to direct canonical /team/sarah-jenkins' },
  { id: 'bl-3', url: 'https://images.acme.io/legacy/diagram-v1.png', blogTitle: 'Headless CMS Architecture', statusCode: 404, linkType: 'Dead Image', suggestedFix: 'Replace with WebP diagram from Smart Image Studio' },
];

export default function ContentRefreshPage() {
  const [activeTab, setActiveTab] = useState<'refresh' | 'cannibalization' | 'broken_links'>('refresh');
  const [refreshingId, setRefreshingId] = useState<string | null>(null);

  const handleTriggerRefresh = (id: string) => {
    setRefreshingId(id);
    setTimeout(() => {
      setRefreshingId(null);
      alert('AI Content Refresh Engine created new version draft with updated stats and fresh diagrams.');
    }, 1200);
  };

  return (
    <DashboardLayout
      title="SEO Maintenance"
      actions={
        <button className="btn btn-primary btn-sm" onClick={() => alert('Scanning all published articles for decay...')}>
          ↻ Run Full Audit Scan
        </button>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Content Refresh & SEO Maintenance</h1>
        <p className="page-subtitle">
          Detect content decay, identify keyword cannibalization, monitor broken links, and automatically update aging articles.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-value">2</div>
          <div className="stat-label">Declining Articles Found</div>
          <div className="stat-change" style={{ color: 'var(--color-error)' }}>
            Avg. -35% traffic decay
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">1</div>
          <div className="stat-label">Cannibalization Cluster</div>
          <div className="stat-change" style={{ color: 'var(--color-warning)' }}>
            3 competing articles
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">3</div>
          <div className="stat-label">Broken Links Detected</div>
          <div className="stat-change" style={{ color: 'var(--color-error)' }}>
            2 external 404s · 1 dead image
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">100%</div>
          <div className="stat-label">Version Protection</div>
          <div className="stat-change up">Zero destructive overwrites</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
        <button
          className={`tab ${activeTab === 'refresh' ? 'active' : ''}`}
          onClick={() => setActiveTab('refresh')}
        >
          Decaying Content Refresh ({mockRefreshArticles.length})
        </button>
        <button
          className={`tab ${activeTab === 'cannibalization' ? 'active' : ''}`}
          onClick={() => setActiveTab('cannibalization')}
        >
          Cannibalization Alerts ({mockCannibalization.length})
        </button>
        <button
          className={`tab ${activeTab === 'broken_links' ? 'active' : ''}`}
          onClick={() => setActiveTab('broken_links')}
        >
          Broken Links & Dead Media ({mockBrokenLinks.length})
        </button>
      </div>

      {/* TAB 1: Content Refresh Engine (Req 77, 78) */}
      {activeTab === 'refresh' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {mockRefreshArticles.map((art) => (
            <div key={art.id} className="card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <span className="badge badge-warning" style={{ fontSize: 10, marginBottom: 4, display: 'inline-block' }}>
                      Published {art.publishedAgeMonths} Months Ago
                    </span>
                    <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>{art.title}</h3>
                  </div>

                  <div style={{ display: 'flex', gap: 16, textAlign: 'right' }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Traffic Decay</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-error)' }}>
                        ↓ {art.trafficDropPct}%
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Position Drop</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-error)' }}>
                        ↓ {art.rankingDrop} pos (Now #{art.currentRanking})
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Recommendations */}
                <div style={{ background: 'var(--surface-app)', padding: 'var(--space-4)', borderRadius: 'var(--radius-sm)', marginBottom: 14 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8, color: 'var(--color-text-primary)' }}>
                    ✦ AI Recommended Actions:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    {art.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                    A new version draft (V2) will be created. Original content remains preserved.
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link href="/editor" className="btn btn-secondary btn-sm" style={{ fontSize: 11 }}>
                      Review in Editor
                    </Link>
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: 11 }}
                      onClick={() => handleTriggerRefresh(art.id)}
                      disabled={refreshingId === art.id}
                    >
                      {refreshingId === art.id ? 'Refreshing Content...' : '✦ Generate AI Refresh Update'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Cannibalization Detection (Req 74) */}
      {activeTab === 'cannibalization' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {mockCannibalization.map((canni, i) => (
            <div key={i} className="card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div>
                    <span className="badge badge-error" style={{ fontSize: 10 }}>Search Intent Conflict</span>
                    <h3 style={{ margin: '4px 0 0 0', fontSize: 16, fontWeight: 600 }}>
                      Target Keyword: &ldquo;{canni.keyword}&rdquo;
                    </h3>
                  </div>
                  <span className="badge badge-cream">Suggested: {canni.suggestedAction}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)' }}>Competing Articles:</div>
                  {canni.competingArticles.map((art) => (
                    <div key={art.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, background: 'var(--surface-app)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                      <span style={{ color: 'var(--color-text-muted)' }}>📄</span>
                      <span style={{ fontWeight: 500 }}>{art.title}</span>
                      <code style={{ fontSize: 11, marginLeft: 'auto' }}>{art.url}</code>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: 12, color: 'var(--color-text-primary)', background: 'var(--color-warning-bg)', padding: '10px 14px', borderRadius: 'var(--radius-sm)', marginBottom: 14 }}>
                  <strong>Strategic Advice:</strong> {canni.reasoning}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" style={{ fontSize: 11 }}>Add Canonical Tag</button>
                  <button className="btn btn-primary btn-sm" style={{ fontSize: 11 }}>Execute Merge Workflow</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Broken Links Monitor (Req 76) */}
      {activeTab === 'broken_links' && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Target URL</th>
                <th>Found in Article</th>
                <th>Issue Type</th>
                <th>Status Code</th>
                <th>Suggested Replacement</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockBrokenLinks.map((link) => (
                <tr key={link.id}>
                  <td>
                    <code style={{ fontSize: 11 }}>{link.url}</code>
                  </td>
                  <td>
                    <span style={{ fontWeight: 500 }}>{link.blogTitle}</span>
                  </td>
                  <td>
                    <span className="badge badge-cream">{link.linkType}</span>
                  </td>
                  <td>
                    <span className={`badge ${link.statusCode === 404 ? 'badge-error' : 'badge-warning'}`}>
                      {link.statusCode}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: 12, color: 'var(--color-success)' }}>{link.suggestedFix}</span>
                  </td>
                  <td>
                    <button className="btn btn-secondary btn-sm" style={{ fontSize: 11, padding: '2px 8px' }}>
                      Apply Fix
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
