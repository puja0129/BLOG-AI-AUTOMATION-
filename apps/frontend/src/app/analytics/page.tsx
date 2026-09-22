'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const publishedData = [
  { month: 'Aug', blogs: 8, views: 12400 },
  { month: 'Sep', blogs: 12, views: 18200 },
  { month: 'Oct', blogs: 15, views: 22100 },
  { month: 'Nov', blogs: 18, views: 31400 },
  { month: 'Dec', blogs: 22, views: 38900 },
  { month: 'Jan', blogs: 28, views: 52800 },
];

const seoData = [
  { name: 'Research', value: 94 },
  { name: 'Keyword', value: 89 },
  { name: 'Outline', value: 91 },
  { name: 'Content', value: 86 },
  { name: 'SEO', value: 88 },
  { name: 'Fact Check', value: 84 },
];

const categoryData = [
  { name: 'SEO', value: 38, color: '#A4B59A' },
  { name: 'Content', value: 26, color: '#C7D3C1' },
  { name: 'AI/Tech', value: 18, color: '#B5B09A' },
  { name: 'Marketing', value: 12, color: '#E6E2D4' },
  { name: 'Other', value: 6, color: '#D8D8CC' },
];

const tooltipStyle = {
  contentStyle: {
    background: '#FFFFFF',
    border: '1px solid #D8D8CC',
    borderRadius: '12px',
    fontSize: 12,
    fontFamily: 'Inter, sans-serif',
    boxShadow: '0 4px 16px rgba(38,49,38,0.08)',
  },
  labelStyle: { color: '#263126', fontWeight: 600 },
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  return (
    <DashboardLayout
      title="Analytics"
      actions={
        <div className="tabs" style={{ margin: 0 }}>
          {(['7d', '30d', '90d'] as const).map((p) => (
            <button
              key={p}
              className={`tab ${period === p ? 'active' : ''}`}
              onClick={() => setPeriod(p)}
            >
              {p === '7d' ? 'Last 7 days' : p === '30d' ? 'Last 30 days' : 'Last 90 days'}
            </button>
          ))}
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Analytics & Performance</h1>
        <p className="page-subtitle">Track content volume, SEO scores, and AI pipeline quality across your editorial library.</p>
      </div>

      {/* Top Stats */}
      <div className="grid-stats" style={{ marginBottom: 'var(--space-8)' }}>
        <div className="stat-card">
          <div className="stat-value">52.8K</div>
          <div className="stat-label">Total Views</div>
          <div className="stat-change up">↑ 36% vs last month</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">128</div>
          <div className="stat-label">Published Blogs</div>
          <div className="stat-change up">↑ 28 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">86</div>
          <div className="stat-label">Avg. SEO Score</div>
          <div className="stat-change up">↑ 4pts improvement</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">3.2m</div>
          <div className="stat-label">Avg. Read Time</div>
          <div className="stat-change" style={{ color: 'var(--color-text-muted)' }}>Target: 3-5 min</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        {/* Published & Views */}
        <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
          <div className="card-header">
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Content Volume & Views</span>
            <span className="badge badge-cream">Last 6 months</span>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={publishedData} margin={{ top: 16, right: 8, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A4B59A" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#A4B59A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6E2D4" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8A9189' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#8A9189' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#8A9189' }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Area yAxisId="right" type="monotone" dataKey="views" stroke="#A4B59A" fill="url(#viewsGrad)" strokeWidth={2} />
                <Bar yAxisId="left" dataKey="blogs" fill="#C7D3C1" radius={[4, 4, 0, 0]} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
          <div className="card-header">
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Content Categories</span>
          </div>
          <div
            className="card-body"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--space-6)',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
              <PieChart width={160} height={160}>
                <Pie data={categoryData} cx={80} cy={80} innerRadius={40} outerRadius={70} dataKey="value">
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </div>
            <div style={{ flex: '1 1 200px', minWidth: 180 }}>
              {categoryData.map((cat) => (
                <div key={cat.name} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginBottom: 'var(--space-2)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: cat.color }} />
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{cat.name}</span>
                  </div>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Pipeline Performance */}
      <div className="card" style={{ borderRadius: 'var(--radius-xl)' }}>
        <div className="card-header">
          <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>AI Pipeline Step Quality (avg)</span>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={seoData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6E2D4" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#8A9189' }} axisLine={false} tickLine={false} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: '#8A9189' }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="value" fill="#A4B59A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
