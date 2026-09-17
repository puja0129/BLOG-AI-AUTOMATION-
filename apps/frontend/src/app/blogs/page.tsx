'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

const mockBlogs = [
  { id: '1', title: '10 Ways to Improve Your Content Strategy in 2025', topic: 'Content Strategy', status: 'PUBLISHED', seoScore: 92, qualityScore: 88, wordCount: 2840, publishedAt: '2025-01-10', tags: ['SEO', 'Content'] },
  { id: '2', title: 'The Complete Guide to Technical SEO for Beginners', topic: 'Technical SEO', status: 'REVIEW', seoScore: 85, qualityScore: 82, wordCount: 3200, publishedAt: null, tags: ['SEO', 'Technical'] },
  { id: '3', title: 'How AI is Transforming Content Marketing', topic: 'AI Marketing', status: 'DRAFT', seoScore: 78, qualityScore: 79, wordCount: 1800, publishedAt: null, tags: ['AI', 'Marketing'] },
  { id: '4', title: 'Understanding E-E-A-T: What Google Really Wants', topic: 'Google E-E-A-T', status: 'SCHEDULED', seoScore: 90, qualityScore: 91, wordCount: 2500, publishedAt: null, tags: ['SEO', 'Google'] },
  { id: '5', title: 'Link Building Strategies That Still Work in 2025', topic: 'Link Building', status: 'IN_PROGRESS', seoScore: null, qualityScore: null, wordCount: 0, publishedAt: null, tags: ['SEO', 'Links'] },
  { id: '6', title: 'The Ultimate Guide to Local SEO for Small Business', topic: 'Local SEO', status: 'PUBLISHED', seoScore: 88, qualityScore: 85, wordCount: 3100, publishedAt: '2025-01-08', tags: ['Local', 'SEO'] },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    PUBLISHED:   { label: 'Published',   cls: 'badge-success' },
    DRAFT:       { label: 'Draft',       cls: 'badge-cream' },
    IN_PROGRESS: { label: 'Generating',  cls: 'badge-info' },
    REVIEW:      { label: 'In Review',   cls: 'badge-warning' },
    SCHEDULED:   { label: 'Scheduled',   cls: 'badge-sage' },
    FAILED:      { label: 'Failed',      cls: 'badge-error' },
  };
  const { label, cls } = map[status] || { label: status, cls: 'badge-cream' };
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function BlogsPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = mockBlogs.filter((b) => {
    if (filter !== 'all' && b.status !== filter) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <DashboardLayout
      title="My Blogs"
      actions={
        <Link href="/blogs/new" className="btn btn-primary btn-sm">
          ✦ New Blog
        </Link>
      }
    >
      <div className="page-header">
        <h1 className="page-title">My Blogs</h1>
        <p className="page-subtitle">{mockBlogs.length} total blogs · {mockBlogs.filter(b => b.status === 'PUBLISHED').length} published</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
        <input
          id="blog-search"
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="tabs" style={{ margin: 0 }}>
          {[
            ['all', 'All'],
            ['PUBLISHED', 'Published'],
            ['DRAFT', 'Drafts'],
            ['SCHEDULED', 'Scheduled'],
            ['IN_PROGRESS', 'Generating'],
          ].map(([val, label]) => (
            <button
              key={val}
              className={`tab ${filter === val ? 'active' : ''}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Blog Title</th>
              <th>Status</th>
              <th>SEO Score</th>
              <th>Quality</th>
              <th>Words</th>
              <th>Tags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((blog) => (
              <tr key={blog.id}>
                <td>
                  <div style={{ maxWidth: 360 }}>
                    <Link
                      href={`/editor?id=${blog.id}`}
                      style={{
                        color: 'var(--color-text-primary)', fontWeight: 500,
                        fontSize: 'var(--text-sm)', textDecoration: 'none',
                        display: 'block', overflow: 'hidden',
                        textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}
                    >
                      {blog.title}
                    </Link>
                    <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{blog.topic}</span>
                  </div>
                </td>
                <td><StatusBadge status={blog.status} /></td>
                <td>
                  {blog.seoScore != null ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="score-bar-track" style={{ width: 50 }}>
                        <div
                          className={`score-bar-fill ${blog.seoScore < 70 ? 'warning' : ''}`}
                          style={{ width: `${blog.seoScore}%` }}
                        />
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{blog.seoScore}</span>
                    </div>
                  ) : <span className="text-muted text-sm">—</span>}
                </td>
                <td>
                  {blog.qualityScore != null ? (
                    <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{blog.qualityScore}</span>
                  ) : <span className="text-muted text-sm">—</span>}
                </td>
                <td className="text-sm text-muted">
                  {blog.wordCount > 0 ? blog.wordCount.toLocaleString() : '—'}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {blog.tags.map((t) => (
                      <span key={t} className="badge badge-cream" style={{ fontSize: 9 }}>{t}</span>
                    ))}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <Link href={`/editor?id=${blog.id}`} className="btn btn-ghost btn-sm">Edit</Link>
                    <button className="btn btn-ghost btn-sm">Check</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">◎</div>
            <div className="empty-state-title">No blogs found</div>
            <p>Try adjusting your filters or create a new blog.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
