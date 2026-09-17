'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface TopicOpportunity {
  topic: string;
  keyword: string;
  intent: 'Informational' | 'Commercial' | 'Transactional';
  priority: 'HIGH' | 'MEDIUM' | 'OPPORTUNITY';
  difficulty: number;
  potentialTraffic: string;
  suggestedType: string;
  competitorGap: string;
}

const mockPillars = [
  {
    id: 'pillar-1',
    name: 'AI-Powered Digital Marketing',
    clusters: [
      {
        name: 'Technical SEO & Automation',
        articles: [
          { title: 'The Complete Guide to Technical SEO in 2025', volume: 14500, kd: 42, status: 'PUBLISHED' },
          { title: 'How Crawlers Evaluate Automated Internal Linking', volume: 5200, kd: 31, status: 'PLANNED' },
          { title: 'Fixing Core Web Vitals with Headless Next.js', volume: 3800, kd: 26, status: 'DRAFT' },
        ],
      },
      {
        name: 'Content Marketing & E-E-A-T',
        articles: [
          { title: 'Understanding E-E-A-T: What Google Really Wants', volume: 18100, kd: 38, status: 'PUBLISHED' },
          { title: 'AI Content Fact Checking Tools & Protocols', volume: 5400, kd: 31, status: 'SCHEDULED' },
          { title: 'How to Build Real Author Topical Authority', volume: 4100, kd: 28, status: 'PLANNED' },
        ],
      },
      {
        name: 'Smart Visual & Image Automation',
        articles: [
          { title: 'AI Blog Image Automation: Realism vs Stock Tropes', volume: 6800, kd: 33, status: 'IN_PRODUCTION' },
          { title: 'Designing SEO-Friendly Technical Flowcharts', volume: 3200, kd: 24, status: 'IDEA' },
        ],
      },
    ],
  },
];

const mockOpportunities: TopicOpportunity[] = [
  { topic: 'AI Detection Bypass vs True Editorial Quality', keyword: 'how to detect ai written content', intent: 'Informational', priority: 'HIGH', difficulty: 35, potentialTraffic: '22,000 /mo', suggestedType: 'Pillar Guide', competitorGap: 'Competitors only discuss detectors; none explain true human tone calibration.' },
  { topic: 'Automating WordPress Publishing with REST API', keyword: 'automate wordpress publishing api', intent: 'Transactional', priority: 'HIGH', difficulty: 22, potentialTraffic: '4,200 /mo', suggestedType: 'Step-by-Step Tutorial', competitorGap: 'Competitor content is outdated (WordPress 5.x); current REST v2 application passwords untouched.' },
  { topic: 'Headless CMS Architecture for High-Volume B2B Blogs', keyword: 'best headless cms for blogging', intent: 'Commercial', priority: 'MEDIUM', difficulty: 48, potentialTraffic: '9,600 /mo', suggestedType: 'Comparison Matrix', competitorGap: 'Missing direct API benchmark data and latency tests.' },
  { topic: 'Content Refresh Strategy for Declining Organic Pages', keyword: 'content refresh framework', intent: 'Informational', priority: 'OPPORTUNITY', difficulty: 29, potentialTraffic: '3,800 /mo', suggestedType: 'Actionable Checklist', competitorGap: 'Zero competitors offer automated version rollback instructions.' },
];

export default function PlannerPage() {
  const [activeTab, setActiveTab] = useState<'clusters' | 'discovery' | 'gaps'>('clusters');
  const [mainTopic, setMainTopic] = useState('Digital Marketing');
  const [industry, setIndustry] = useState('B2B SaaS');
  const [generating, setGenerating] = useState(false);

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      alert('AI synthesized new Pillar and Cluster mapping for ' + mainTopic);
    }, 800);
  };

  return (
    <DashboardLayout
      title="Content Planner"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/calendar" className="btn btn-secondary btn-sm">
            📅 View Calendar
          </Link>
          <button className="btn btn-primary btn-sm" onClick={handleGeneratePlan}>
            ✦ Generate Topic Plan
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">AI Content Planner & Topic Clusters</h1>
        <p className="page-subtitle">
          Transform high-level niche ideas into comprehensive pillar hubs, supporting cluster articles, and internal linking roadmaps.
        </p>
      </div>

      {/* Generator Prompt Bar */}
      <form onSubmit={handleGeneratePlan} className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr auto', gap: 'var(--space-3)', alignItems: 'end' }}>
          <div>
            <label className="label">Pillar Topic</label>
            <input
              className="input"
              value={mainTopic}
              onChange={(e) => setMainTopic(e.target.value)}
              placeholder="e.g. Digital Marketing, Solar Energy, FinTech"
            />
          </div>
          <div>
            <label className="label">Industry / Niche</label>
            <input
              className="input"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g. B2B SaaS"
            />
          </div>
          <div>
            <label className="label">Target Audience</label>
            <input className="input" defaultValue="Marketing Leaders & Founders" />
          </div>
          <button type="submit" className="btn btn-primary" disabled={generating} style={{ height: 42 }}>
            {generating ? 'Mapping Clusters...' : 'Generate Plan'}
          </button>
        </div>
      </form>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
        <button
          className={`tab ${activeTab === 'clusters' ? 'active' : ''}`}
          onClick={() => setActiveTab('clusters')}
        >
          Pillar & Topic Clusters (Pillar: {mockPillars[0].name})
        </button>
        <button
          className={`tab ${activeTab === 'discovery' ? 'active' : ''}`}
          onClick={() => setActiveTab('discovery')}
        >
          Topic Discovery Engine ({mockOpportunities.length} Uncovered)
        </button>
        <button
          className={`tab ${activeTab === 'gaps' ? 'active' : ''}`}
          onClick={() => setActiveTab('gaps')}
        >
          Competitor Gap & SERP Scrape
        </button>
      </div>

      {/* TAB 1: Pillar & Clusters View (Req 69, 73) */}
      {activeTab === 'clusters' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {mockPillars.map((pillar) => (
            <div key={pillar.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 12 }}>
                <div>
                  <span className="badge badge-sage" style={{ marginBottom: 4, display: 'inline-block' }}>
                    Core Pillar Hub
                  </span>
                  <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, margin: 0 }}>
                    {pillar.name}
                  </h2>
                </div>
                <Link href="/blogs/new" className="btn btn-primary btn-sm">
                  + Add Cluster Article
                </Link>
              </div>

              {/* Clusters Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
                {pillar.clusters.map((cluster) => (
                  <div
                    key={cluster.name}
                    style={{
                      background: 'var(--surface-app)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                      padding: 'var(--space-4)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{cluster.name}</h4>
                      <span className="badge badge-cream" style={{ fontSize: 10 }}>
                        {cluster.articles.length} posts
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {cluster.articles.map((art) => (
                        <div
                          key={art.title}
                          style={{
                            background: '#FFFFFF',
                            border: '1px solid var(--color-border-soft)',
                            borderRadius: 'var(--radius-sm)',
                            padding: 8,
                            fontSize: 12,
                          }}
                        >
                          <div style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 4, lineHeight: 1.3 }}>
                            {art.title}
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--color-text-muted)' }}>
                            <span>Vol: {art.volume.toLocaleString()}</span>
                            <span>KD: {art.kd}</span>
                            <span
                              className={`badge ${
                                art.status === 'PUBLISHED'
                                  ? 'badge-success'
                                  : art.status === 'SCHEDULED'
                                  ? 'badge-sage'
                                  : 'badge-cream'
                              }`}
                              style={{ fontSize: 9, padding: '1px 5px' }}
                            >
                              {art.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Topic Discovery Engine (Req 70) */}
      {activeTab === 'discovery' && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Opportunity Topic</th>
                <th>Target Keyword</th>
                <th>Search Intent</th>
                <th>Difficulty</th>
                <th>Traffic Potential</th>
                <th>Priority</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {mockOpportunities.map((op) => (
                <tr key={op.topic}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{op.topic}</div>
                    <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{op.suggestedType}</span>
                  </td>
                  <td><code>{op.keyword}</code></td>
                  <td>
                    <span className="badge badge-sage">{op.intent}</span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{op.difficulty}</span> / 100
                  </td>
                  <td>
                    <strong>{op.potentialTraffic}</strong>
                  </td>
                  <td>
                    <span className={`badge ${op.priority === 'HIGH' ? 'badge-warning' : 'badge-cream'}`}>
                      {op.priority}
                    </span>
                  </td>
                  <td>
                    <Link
                      href={`/blogs/new?topic=${encodeURIComponent(op.topic)}`}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: 11, padding: '3px 8px', textDecoration: 'none' }}
                    >
                      ✦ Write Article
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: Competitor Gap & SERP Scrape (Req 71, 72) */}
      {activeTab === 'gaps' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="card">
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, marginBottom: 8 }}>
              Competitor Unanswered Angles & Content Gaps
            </h3>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
              Top ranking pages were analyzed across headings, word count, and FAQs to uncover what competitors left out.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {mockOpportunities.map((gap, i) => (
                <div
                  key={i}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                    background: 'var(--surface-app)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{gap.topic}</span>
                    <span className="badge badge-sage">Keyword: {gap.keyword}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                    <strong>Detected Gap:</strong> {gap.competitorGap}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
