'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface KeywordItem {
  id: string;
  term: string;
  intent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
  volume: number;
  kd: number; // 0-100
  cpc: number;
  serpFeatures: string[];
  cluster: string;
}

const mockKeywords: KeywordItem[] = [
  { id: '1', term: 'ai blog generator workflow', intent: 'Commercial', volume: 8400, kd: 34, cpc: 3.40, serpFeatures: ['PAA', 'Snippet'], cluster: 'AI Writing & Tools' },
  { id: '2', term: 'content automation for b2b', intent: 'Commercial', volume: 4200, kd: 28, cpc: 5.10, serpFeatures: ['Snippet'], cluster: 'Content Strategy' },
  { id: '3', term: 'how to detect ai written content', intent: 'Informational', volume: 22000, kd: 65, cpc: 1.80, serpFeatures: ['PAA', 'Video'], cluster: 'AI Detection' },
  { id: '4', term: 'seo content optimization checklist', intent: 'Informational', volume: 14500, kd: 42, cpc: 2.90, serpFeatures: ['PAA', 'Snippet'], cluster: 'SEO Architecture' },
  { id: '5', term: 'best headless cms for blogging', intent: 'Commercial', volume: 9600, kd: 51, cpc: 4.80, serpFeatures: ['Snippet'], cluster: 'Publishing Infrastructure' },
  { id: '6', term: 'google eeat guidelines explained', intent: 'Informational', volume: 18100, kd: 38, cpc: 2.10, serpFeatures: ['PAA', 'Snippet'], cluster: 'SEO Architecture' },
  { id: '7', term: 'automate wordpress publishing with api', intent: 'Transactional', volume: 3800, kd: 22, cpc: 6.20, serpFeatures: ['Snippet'], cluster: 'Publishing Infrastructure' },
  { id: '8', term: 'ai content fact checking tools', intent: 'Commercial', volume: 5400, kd: 31, cpc: 4.50, serpFeatures: ['PAA'], cluster: 'AI Writing & Tools' },
];

export default function KeywordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCluster, setSelectedCluster] = useState('All');
  const [selectedIntent, setSelectedIntent] = useState('All');

  const clusters = ['All', 'AI Writing & Tools', 'SEO Architecture', 'Content Strategy', 'Publishing Infrastructure', 'AI Detection'];

  const filtered = mockKeywords.filter((k) => {
    if (selectedCluster !== 'All' && k.cluster !== selectedCluster) return false;
    if (selectedIntent !== 'All' && k.intent !== selectedIntent) return false;
    if (searchTerm && !k.term.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const getKdColor = (kd: number) => {
    if (kd <= 30) return { bg: 'var(--color-success-bg)', text: 'var(--color-success)', label: 'Easy' };
    if (kd <= 55) return { bg: 'var(--color-warning-bg)', text: 'var(--color-warning)', label: 'Moderate' };
    return { bg: 'var(--color-error-bg)', text: 'var(--color-error)', label: 'Hard' };
  };

  const getIntentBadge = (intent: string) => {
    switch (intent) {
      case 'Informational': return 'badge-sage';
      case 'Commercial': return 'badge-cream';
      case 'Transactional': return 'badge-success';
      default: return 'badge-info';
    }
  };

  return (
    <DashboardLayout
      title="Keyword Intelligence"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => alert('Exporting keyword cluster CSV...')}>
            ↓ Export CSV
          </button>
          <Link href="/blogs/new" className="btn btn-primary btn-sm">
            ✦ Generate from Keyword
          </Link>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Keyword Research & Cluster Planner</h1>
        <p className="page-subtitle">Discover high-intent keyword opportunities, monitor search difficulty, and map topics to pillar clusters.</p>
      </div>

      {/* Top metrics */}
      <div className="grid-stats" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-value">86.0K</div>
          <div className="stat-label">Total Monthly Volume</div>
          <div className="stat-change up">Across 8 Tracked Opportunities</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">38</div>
          <div className="stat-label">Average Difficulty (KD)</div>
          <div className="stat-change">Moderate Competition</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">$3.85</div>
          <div className="stat-label">Average Commercial CPC</div>
          <div className="stat-change up">High Commercial Value</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">5</div>
          <div className="stat-label">Topic Clusters Active</div>
          <div className="stat-change up">Pillar Strategy Mapped</div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <input
              className="input"
              placeholder="Search keyword ideas or filter by term..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Intent:</span>
            <select
              className="select"
              style={{ width: 'auto' }}
              value={selectedIntent}
              onChange={(e) => setSelectedIntent(e.target.value)}
            >
              <option value="All">All Intents</option>
              <option value="Informational">Informational</option>
              <option value="Commercial">Commercial</option>
              <option value="Transactional">Transactional</option>
            </select>
          </div>
        </div>

        {/* Cluster Tabs */}
        <div className="tabs" style={{ margin: 'var(--space-4) 0 0 0', borderTop: '1px solid var(--color-border-soft)', paddingTop: 'var(--space-3)' }}>
          {clusters.map((c) => (
            <button
              key={c}
              className={`tab ${selectedCluster === c ? 'active' : ''}`}
              onClick={() => setSelectedCluster(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Keywords Table — Desktop */}
      <div className="table-wrapper table-desktop-only table-scroll">
        <table className="table">
          <thead>
            <tr>
              <th>Keyword Term</th>
              <th>Intent</th>
              <th>Monthly Volume</th>
              <th>Difficulty (KD)</th>
              <th>CPC</th>
              <th>Cluster</th>
              <th>SERP Features</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const kdInfo = getKdColor(item.kd);
              return (
                <tr key={item.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{item.term}</div>
                  </td>
                  <td>
                    <span className={`badge ${getIntentBadge(item.intent)}`}>
                      {item.intent}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{item.volume.toLocaleString()}</span> /mo
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span
                        style={{
                          background: kdInfo.bg,
                          color: kdInfo.text,
                          padding: '2px 6px',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {item.kd}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{kdInfo.label}</span>
                    </div>
                  </td>
                  <td>${item.cpc.toFixed(2)}</td>
                  <td>
                    <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{item.cluster}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {item.serpFeatures.map((f) => (
                        <span key={f} className="badge badge-cream" style={{ fontSize: 10, padding: '1px 5px' }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <Link
                      href={`/blogs/new?topic=${encodeURIComponent(item.term)}`}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: 11, padding: '4px 10px', textDecoration: 'none' }}
                    >
                      ✦ Create Post
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Keywords Mobile Cards */}
      <div className="blog-list-cards">
        {filtered.map((item) => {
          const kdInfo = getKdColor(item.kd);
          return (
            <div key={item.id} className="blog-card-item">
              <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                {item.term}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
                <span className={`badge ${getIntentBadge(item.intent)}`}>{item.intent}</span>
                <span style={{ background: kdInfo.bg, color: kdInfo.text, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                  KD: {item.kd} · {kdInfo.label}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{item.volume.toLocaleString()}</span>/mo · ${item.cpc.toFixed(2)} CPC
                </div>
                <Link href={`/blogs/new?topic=${encodeURIComponent(item.term)}`} className="btn btn-secondary btn-sm">
                  ✦ Create
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
