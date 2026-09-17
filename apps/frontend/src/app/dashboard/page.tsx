'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ScoreRing from '@/components/ui/ScoreRing';

// Fake data for demo
const mockStats = {
  total: 128,
  published: 94,
  scheduled: 24,
  drafts: 10,
  avgSeoScore: 86,
};

const mockRecentBlogs = [
  { id: '1', title: '10 Ways to Improve Your Content Strategy in 2025', status: 'PUBLISHED', seoScore: 92, qualityScore: 88, updatedAt: '2 hours ago' },
  { id: '2', title: 'The Complete Guide to Technical SEO for Beginners', status: 'REVIEW', seoScore: 85, qualityScore: 82, updatedAt: '4 hours ago' },
  { id: '3', title: 'How AI is Transforming Content Marketing', status: 'DRAFT', seoScore: 78, qualityScore: 79, updatedAt: '1 day ago' },
  { id: '4', title: 'Understanding E-E-A-T: What Google Really Wants', status: 'SCHEDULED', seoScore: 90, qualityScore: 91, updatedAt: '2 days ago' },
  { id: '5', title: 'Link Building Strategies That Still Work in 2025', status: 'IN_PROGRESS', seoScore: null, qualityScore: null, updatedAt: '3 days ago' },
];

const mockActivity = [
  { type: 'published', label: '"10 Ways to Improve..." published to WordPress', time: '2h ago', icon: '✓' },
  { type: 'generated', label: 'AI generated "Understanding E-E-A-T"', time: '5h ago', icon: '✦' },
  { type: 'checked', label: 'Content check completed for "Link Building..."', time: '1d ago', icon: '◆' },
  { type: 'scheduled', label: '"Complete Guide to Technical SEO" scheduled', time: '2d ago', icon: '⏱' },
];

function StatusBadge({ status }: { status: string }) {
  const statusMap: Record<string, { label: string; className: string }> = {
    PUBLISHED:   { label: 'Published',   className: 'badge-success' },
    DRAFT:       { label: 'Draft',       className: 'badge-cream' },
    IN_PROGRESS: { label: 'Generating',  className: 'badge-info' },
    REVIEW:      { label: 'In Review',   className: 'badge-warning' },
    SCHEDULED:   { label: 'Scheduled',   className: 'badge-sage' },
    FAILED:      { label: 'Failed',      className: 'badge-error' },
  };
  const { label, className } = statusMap[status] || { label: status, className: 'badge-cream' };
  return <span className={`badge ${className}`}>{label}</span>;
}

function WelcomeGreeting({ user }: { user: any }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.firstName || 'there';

  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      <h1 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'var(--text-3xl)',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        letterSpacing: '-0.02em',
      }}>
        {greeting}, {firstName} 👋
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginTop: 6, marginBottom: 0 }}>
        Your content workspace is ready. Let&apos;s create something great today.
      </p>
    </div>
  );
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [stats] = useState(mockStats);
  const [recentBlogs] = useState(mockRecentBlogs);

  useEffect(() => {
    const u = localStorage.getItem('blogai_user');
    if (u) setUser(JSON.parse(u));
  }, []);

  return (
    <DashboardLayout title="Dashboard">
      <WelcomeGreeting user={user} />

      {/* Stats Grid */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-8)' }}>
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Blogs</div>
          <div className="stat-change up">↑ 12 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.published}</div>
          <div className="stat-label">Published</div>
          <div className="stat-change up">↑ 8 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.scheduled}</div>
          <div className="stat-label">Scheduled</div>
          <div className="stat-change" style={{ color: 'var(--color-text-muted)' }}>Next: tomorrow</div>
        </div>
        <div className="stat-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div className="stat-value">{stats.avgSeoScore}</div>
              <div className="stat-label">Avg. SEO Score</div>
            </div>
            <ScoreRing value={stats.avgSeoScore} size={56} strokeWidth={5} />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-6)', alignItems: 'start' }}>
        {/* Recent Content */}
        <div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 'var(--space-4)',
          }}>
            <h2 style={{
              fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)',
              color: 'var(--color-text-primary)', fontWeight: 600,
            }}>
              Recent Content
            </h2>
            <Link href="/blogs" className="btn btn-ghost btn-sm">View all →</Link>
          </div>

          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>SEO</th>
                  <th>Quality</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {recentBlogs.map((blog) => (
                  <tr key={blog.id} style={{ cursor: 'pointer' }}>
                    <td>
                      <Link
                        href={`/blogs/${blog.id}`}
                        style={{
                          color: 'var(--color-text-primary)',
                          fontWeight: 500,
                          textDecoration: 'none',
                          fontSize: 'var(--text-sm)',
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: '340px',
                        }}
                      >
                        {blog.title}
                      </Link>
                    </td>
                    <td><StatusBadge status={blog.status} /></td>
                    <td>
                      {blog.seoScore != null ? (
                        <div className="score-bar-wrapper">
                          <div className="score-bar-track" style={{ width: 60 }}>
                            <div
                              className={`score-bar-fill ${blog.seoScore < 60 ? 'error' : blog.seoScore < 75 ? 'warning' : ''}`}
                              style={{ width: `${blog.seoScore}%` }}
                            />
                          </div>
                          <span className="score-bar-value">{blog.seoScore}</span>
                        </div>
                      ) : <span className="text-muted text-sm">—</span>}
                    </td>
                    <td>
                      {blog.qualityScore != null ? (
                        <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                          {blog.qualityScore}
                        </span>
                      ) : <span className="text-muted text-sm">—</span>}
                    </td>
                    <td className="text-sm text-muted">{blog.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Quick Actions</span>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <Link href="/blogs/new" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                ✦ Generate New Blog
              </Link>
              <Link href="/media" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                🖼 Smart Image Studio
              </Link>
              <Link href="/brief" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                📋 Content Briefs
              </Link>
              <Link href="/knowledge" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
                📚 Knowledge Vault & RAG
              </Link>
              <Link href="/calendar" className="btn btn-ghost" style={{ justifyContent: 'center' }}>
                📅 Content Calendar
              </Link>
              <Link href="/schemas" className="btn btn-ghost" style={{ justifyContent: 'center' }}>
                ⚙ Schema & CTR Studio
              </Link>
              <Link href="/planner" className="btn btn-ghost" style={{ justifyContent: 'center' }}>
                🗺 AI Content Planner
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <div className="card-header">
              <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Recent Activity</span>
            </div>
            <div className="card-body" style={{ padding: 'var(--space-4) var(--space-5)' }}>
              {mockActivity.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
                  paddingBottom: 'var(--space-3)',
                  borderBottom: i < mockActivity.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
                  marginBottom: i < mockActivity.length - 1 ? 'var(--space-3)' : 0,
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 'var(--radius-sm)',
                    background: 'var(--surface-panel)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, flexShrink: 0,
                    color: 'var(--color-sage-primary)',
                  }}>
                    {item.icon}
                  </div>
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <p style={{
                      fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)',
                      lineHeight: 1.5, marginBottom: 2, marginTop: 0,
                      overflow: 'hidden', textOverflow: 'ellipsis',
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                    }}>
                      {item.label}
                    </p>
                    <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Health */}
          <div className="card card-sage">
            <div className="card-body">
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontFamily: 'var(--font-serif)', fontWeight: 600,
                color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)',
                fontSize: 'var(--text-base)',
              }}>
                <span>Platform Health</span>
                <Link href="/health" style={{ fontSize: 11, color: 'var(--color-sage-primary)', textDecoration: 'none', fontWeight: 500 }}>
                  View All →
                </Link>
              </div>
              {[
                { label: 'API', status: 'Operational', ok: true },
                { label: 'AI Workers', status: '5 active', ok: true },
                { label: 'Redis', status: 'Connected', ok: true },
                { label: 'Database', status: 'Healthy', ok: true },
              ].map((item) => (
                <div key={item.label} style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', marginBottom: 'var(--space-2)',
                }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                    {item.label}
                  </span>
                  <span style={{
                    fontSize: 'var(--text-xs)', fontWeight: 600,
                    color: item.ok ? 'var(--color-success)' : 'var(--color-error)',
                  }}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
