'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { StatusBadge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';

const mockBlogs = [
  { id: '1', title: '10 Ways to Improve Your Content Strategy in 2025',   topic: 'Content Strategy', status: 'PUBLISHED',   seoScore: 92, qualityScore: 88, wordCount: 2840, publishedAt: '2025-01-10', tags: ['SEO', 'Content'] },
  { id: '2', title: 'The Complete Guide to Technical SEO for Beginners',   topic: 'Technical SEO',    status: 'REVIEW',      seoScore: 85, qualityScore: 82, wordCount: 3200, publishedAt: null,         tags: ['SEO', 'Technical'] },
  { id: '3', title: 'How AI is Transforming Content Marketing',            topic: 'AI Marketing',     status: 'DRAFT',       seoScore: 78, qualityScore: 79, wordCount: 1800, publishedAt: null,         tags: ['AI', 'Marketing'] },
  { id: '4', title: 'Understanding E-E-A-T: What Google Really Wants',     topic: 'Google E-E-A-T',   status: 'SCHEDULED',   seoScore: 90, qualityScore: 91, wordCount: 2500, publishedAt: null,         tags: ['SEO', 'Google'] },
  { id: '5', title: 'Link Building Strategies That Still Work in 2025',   topic: 'Link Building',    status: 'IN_PROGRESS', seoScore: null, qualityScore: null, wordCount: 0, publishedAt: null,       tags: ['SEO', 'Links'] },
  { id: '6', title: 'The Ultimate Guide to Local SEO for Small Business',  topic: 'Local SEO',        status: 'PUBLISHED',   seoScore: 88, qualityScore: 85, wordCount: 3100, publishedAt: '2025-01-08', tags: ['Local', 'SEO'] },
];

const filterOptions = [
  { val: 'all',          label: 'All' },
  { val: 'PUBLISHED',    label: 'Published' },
  { val: 'DRAFT',        label: 'Drafts' },
  { val: 'SCHEDULED',    label: 'Scheduled' },
  { val: 'IN_PROGRESS',  label: 'Generating' },
  { val: 'REVIEW',       label: 'In Review' },
];

export default function BlogsPage() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'seo' | 'quality'>('date');
  const [actionMenuOpenId, setActionMenuOpenId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  useEffect(() => {
    if (!actionMenuOpenId) return;
    const close = () => setActionMenuOpenId(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [actionMenuOpenId]);

  const filtered = mockBlogs
    .filter((b) => {
      if (filter !== 'all' && b.status !== filter) return false;
      if (search && !b.title.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'seo') return (b.seoScore ?? 0) - (a.seoScore ?? 0);
      if (sortBy === 'quality') return (b.qualityScore ?? 0) - (a.qualityScore ?? 0);
      return b.id.localeCompare(a.id); // date desc by id proxy
    });

  const publishedCount = mockBlogs.filter((b) => b.status === 'PUBLISHED').length;

  return (
    <DashboardLayout
      title="My Blogs"
      actions={
        <Link href="/blogs/new" className="btn btn-primary btn-sm">
          ✦ New Blog
        </Link>
      }
    >
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">My Blogs</h1>
        <p className="page-subtitle">
          {mockBlogs.length} total blogs · {publishedCount} published
        </p>
      </div>

      {/* Filter Row */}
      <div
        style={{
          display: 'flex',
          gap: 'var(--space-3)',
          marginBottom: 'var(--space-5)',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          id="blog-search"
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="tabs" style={{ margin: 0, flex: 1, overflowX: 'auto', WebkitOverflowScrolling: 'touch', minWidth: 0 }}>
          {filterOptions.map(({ val, label }) => (
            <button
              key={val}
              className={`tab ${filter === val ? 'active' : ''}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sort control */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>Sort by:</span>
          <select
            className="input select"
            style={{ width: 'auto', minHeight: 36, padding: '4px 32px 4px 10px', fontSize: 12 }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
          >
            <option value="date">Date</option>
            <option value="seo">SEO Score</option>
            <option value="quality">Quality</option>
          </select>
        </div>
      </div>

      {/* ── Desktop Table ─────────────────────────────────── */}
      <div className="table-wrapper table-desktop-only table-scroll">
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
                        color: 'var(--color-text-primary)',
                        fontWeight: 500,
                        fontSize: 'var(--text-sm)',
                        textDecoration: 'none',
                        display: 'block',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {blog.title}
                    </Link>
                    <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                      {blog.topic}
                    </span>
                  </div>
                </td>
                <td>
                  <StatusBadge status={blog.status} />
                </td>
                <td>
                  {blog.seoScore != null ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="score-bar-track" style={{ width: 50 }}>
                        <div
                          className={`score-bar-fill ${blog.seoScore < 70 ? 'warning' : ''}`}
                          style={{ width: `${blog.seoScore}%` }}
                        />
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                        {blog.seoScore}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted text-sm">—</span>
                  )}
                </td>
                <td>
                  {blog.qualityScore != null ? (
                    <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                      {blog.qualityScore}
                    </span>
                  ) : (
                    <span className="text-muted text-sm">—</span>
                  )}
                </td>
                <td className="text-sm text-muted">
                  {blog.wordCount > 0 ? blog.wordCount.toLocaleString() : '—'}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {blog.tags.map((t) => (
                      <span key={t} className="badge badge-cream" style={{ fontSize: 9 }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                    <Link href={`/editor?id=${blog.id}`} className="btn btn-ghost btn-sm">Edit</Link>
                    <div className="action-dropdown-wrap" onClick={(e) => e.stopPropagation()}>
                      <button
                        className="more-btn"
                        title="More actions"
                        aria-label="More actions for this blog"
                        style={{ fontSize: 20 }}
                        onClick={() => setActionMenuOpenId(actionMenuOpenId === blog.id ? null : blog.id)}
                      >
                        ···
                      </button>
                      {actionMenuOpenId === blog.id && (
                        <div className="action-dropdown-menu">
                          <Link href={`/editor?id=${blog.id}`} className="action-dropdown-item">
                            <span>✏</span> Edit Article
                          </Link>
                          <Link href={`/content-checker?id=${blog.id}`} className="action-dropdown-item">
                            <span>✓</span> Quality Audit
                          </Link>
                          <button
                            type="button"
                            className="action-dropdown-item"
                            onClick={() => {
                              if (typeof window !== 'undefined') {
                                navigator.clipboard?.writeText(window.location.origin + `/editor?id=${blog.id}`);
                              }
                              setActionMenuOpenId(null);
                              showToast('Blog link copied to clipboard');
                            }}
                          >
                            <span>🔗</span> Copy Link
                          </button>
                          <button
                            type="button"
                            className="action-dropdown-item"
                            onClick={() => {
                              setActionMenuOpenId(null);
                              showToast(`Duplicated "${blog.title.slice(0, 22)}..."`);
                            }}
                          >
                            <span>⧉</span> Duplicate
                          </button>
                          <button
                            type="button"
                            className="action-dropdown-item danger"
                            onClick={() => {
                              setActionMenuOpenId(null);
                              showToast(`"${blog.title.slice(0, 20)}..." moved to trash`);
                            }}
                          >
                            <span>🗑</span> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <EmptyState
            icon="◎"
            title="No blogs found"
            description="Try adjusting your filters or create a new blog."
            actionLabel="✦ New Blog"
            actionHref="/blogs/new"
          />
        )}
      </div>

      {/* ── Mobile Cards ──────────────────────────────────── */}
      <div className="blog-list-cards">
        {filtered.length === 0 ? (
          <EmptyState
            icon="◎"
            title="No blogs found"
            description="Try adjusting your filters or create a new blog."
            actionLabel="✦ New Blog"
            actionHref="/blogs/new"
          />
        ) : (
          filtered.map((blog) => (
            <div key={blog.id} className="blog-card-item">
              {/* Title */}
              <div className="blog-card-item-title">
                <Link
                  href={`/editor?id=${blog.id}`}
                  style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }}
                >
                  {blog.title}
                </Link>
              </div>

              {/* Meta row */}
              <div className="blog-card-item-meta">
                <StatusBadge status={blog.status} />
                <span
                  style={{
                    fontSize: 11,
                    color: 'var(--color-text-muted)',
                    background: 'var(--surface-panel)',
                    borderRadius: 'var(--radius-full)',
                    padding: '2px 8px',
                  }}
                >
                  {blog.topic}
                </span>
              </div>

              {/* Scores row */}
              {(blog.seoScore != null || blog.wordCount > 0) && (
                <div
                  style={{
                    display: 'flex',
                    gap: 'var(--space-4)',
                    marginBottom: 'var(--space-3)',
                    flexWrap: 'wrap',
                  }}
                >
                  {blog.seoScore != null && (
                    <div>
                      <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'block', marginBottom: 3 }}>
                        SEO Score
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div className="score-bar-track" style={{ width: 48 }}>
                          <div
                            className={`score-bar-fill ${blog.seoScore < 70 ? 'warning' : ''}`}
                            style={{ width: `${blog.seoScore}%` }}
                          />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{blog.seoScore}</span>
                      </div>
                    </div>
                  )}
                  {blog.qualityScore != null && (
                    <div>
                      <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'block', marginBottom: 3 }}>Quality</span>
                      <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>
                        {blog.qualityScore}
                      </span>
                    </div>
                  )}
                  {blog.wordCount > 0 && (
                    <div>
                      <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'block', marginBottom: 3 }}>Words</span>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                        {blog.wordCount.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Footer */}
              <div className="blog-card-item-footer">
                <div style={{ display: 'flex', gap: 4 }}>
                  {blog.tags.map((t) => (
                    <span key={t} className="badge badge-cream" style={{ fontSize: 9 }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <Link href={`/editor?id=${blog.id}`} className="btn btn-ghost btn-sm">
                    Edit
                  </Link>
                  <Link href={`/content-checker?id=${blog.id}`} className="btn btn-ghost btn-sm">
                    Check
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Feedback Toast */}
      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: 'var(--space-6)',
            right: 'var(--space-6)',
            background: 'var(--surface-card)',
            border: '1px solid var(--color-border-strong)',
            color: 'var(--color-text-primary)',
            padding: '10px 18px',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            fontSize: 'var(--text-sm)',
            fontWeight: 500,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>✓</span>
          <span>{toastMsg}</span>
        </div>
      )}
    </DashboardLayout>
  );
}
