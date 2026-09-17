'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const QUEUE_NAMES = [
  'research-queue', 'keyword-queue', 'competitor-queue', 'outline-queue',
  'content-generation-queue', 'seo-queue', 'fact-check-queue',
  'ai-detection-queue', 'content-checker-queue', 'image-generation-queue',
  'publishing-queue', 'analytics-queue', 'optimization-queue', 'notification-queue',
];

function generateMockStats() {
  return QUEUE_NAMES.map((name) => ({
    name,
    waiting: Math.floor(Math.random() * 12),
    active: Math.floor(Math.random() * 4),
    completed: Math.floor(Math.random() * 500) + 100,
    failed: Math.floor(Math.random() * 5),
    delayed: Math.floor(Math.random() * 3),
  }));
}

export default function QueuesPage() {
  const [stats, setStats] = useState(generateMockStats());
  const [refreshing, setRefreshing] = useState(false);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setStats(generateMockStats());
      setRefreshing(false);
    }, 600);
  };

  useEffect(() => {
    const interval = setInterval(refresh, 10000);
    return () => clearInterval(interval);
  }, []);

  const totalActive = stats.reduce((s, q) => s + q.active, 0);
  const totalWaiting = stats.reduce((s, q) => s + q.waiting, 0);
  const totalFailed = stats.reduce((s, q) => s + q.failed, 0);
  const totalCompleted = stats.reduce((s, q) => s + q.completed, 0);

  return (
    <DashboardLayout
      title="Queue Monitor"
      actions={
        <button className="btn btn-ghost btn-sm" onClick={refresh} disabled={refreshing}>
          {refreshing ? 'Refreshing...' : '↺ Refresh'}
        </button>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Queue Monitor</h1>
        <p className="page-subtitle">Real-time view of all BullMQ processing queues.</p>
      </div>

      {/* Summary Stats */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--color-success)' }}>{totalActive}</div>
          <div className="stat-label">Active Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalWaiting}</div>
          <div className="stat-label">Waiting</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalCompleted.toLocaleString()}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: totalFailed > 0 ? 'var(--color-error)' : undefined }}>
            {totalFailed}
          </div>
          <div className="stat-label">Failed</div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Queue</th>
              <th>Active</th>
              <th>Waiting</th>
              <th>Delayed</th>
              <th>Completed</th>
              <th>Failed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((q) => (
              <tr key={q.name}>
                <td>
                  <span style={{
                    fontFamily: 'monospace', fontSize: 12,
                    background: 'var(--surface-panel)', padding: '3px 8px',
                    borderRadius: 'var(--radius-sm)',
                  }}>
                    {q.name}
                  </span>
                </td>
                <td>
                  <span style={{ color: q.active > 0 ? 'var(--color-success)' : 'var(--color-text-muted)', fontWeight: q.active > 0 ? 600 : 400 }}>
                    {q.active}
                  </span>
                </td>
                <td>{q.waiting}</td>
                <td>{q.delayed}</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{q.completed.toLocaleString()}</td>
                <td>
                  <span style={{ color: q.failed > 0 ? 'var(--color-error)' : 'var(--color-text-muted)', fontWeight: q.failed > 0 ? 600 : 400 }}>
                    {q.failed}
                  </span>
                </td>
                <td>
                  <span className={`badge ${q.active > 0 ? 'badge-success' : q.waiting > 0 ? 'badge-info' : 'badge-cream'}`}>
                    {q.active > 0 ? 'Processing' : q.waiting > 0 ? 'Queued' : 'Idle'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{
        marginTop: 'var(--space-4)', padding: 'var(--space-3) var(--space-4)',
        background: 'var(--surface-panel)', borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)',
        display: 'flex', justifyContent: 'space-between',
      }}>
        <span>Auto-refreshes every 10 seconds</span>
        <span>{QUEUE_NAMES.length} active queues</span>
      </div>
    </DashboardLayout>
  );
}
