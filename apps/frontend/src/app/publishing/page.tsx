'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface ConnectedChannel {
  id: string;
  name: string;
  type: 'wordpress' | 'ghost' | 'medium' | 'webhook';
  icon: string;
  status: 'connected' | 'error' | 'pending';
  publishedCount: number;
  lastSync: string;
  url: string;
}

const mockChannels: ConnectedChannel[] = [
  { id: 'wp-1', name: 'Primary Engineering Blog', type: 'wordpress', icon: '🌐', status: 'connected', publishedCount: 64, lastSync: '12 mins ago', url: 'https://blog.acme.io' },
  { id: 'ghost-1', name: 'Product & Newsletter Hub', type: 'ghost', icon: '👻', status: 'connected', publishedCount: 22, lastSync: '2 hours ago', url: 'https://acme.ghost.io' },
  { id: 'webhook-1', name: 'Production Headless Sync', type: 'webhook', icon: '⚡', status: 'connected', publishedCount: 94, lastSync: 'Just now', url: 'https://api.acme.io/webhooks' },
  { id: 'medium-1', name: 'Medium Publication', type: 'medium', icon: 'Ⓜ', status: 'pending', publishedCount: 0, lastSync: 'Never', url: 'https://medium.com/@acme-inc' },
];

const mockPublishedLogs = [
  { id: 'pub-1', title: '10 Ways to Improve Your Content Strategy in 2025', channel: 'WordPress', status: 'LIVE', liveUrl: 'https://blog.acme.io/content-strategy-2025', publishedAt: 'Jan 10, 2025', views: 3420 },
  { id: 'pub-2', title: 'The Complete Guide to Technical SEO for Beginners', channel: 'Ghost', status: 'SCHEDULED', liveUrl: null, publishedAt: 'Jan 18, 2025 at 09:00 AM', views: 0 },
  { id: 'pub-3', title: 'Understanding E-E-A-T: What Google Really Wants', channel: 'WordPress', status: 'LIVE', liveUrl: 'https://blog.acme.io/eeat-guidelines-google', publishedAt: 'Jan 08, 2025', views: 8910 },
  { id: 'pub-4', title: 'The Ultimate Guide to Local SEO for Small Business', channel: 'Webhook', status: 'LIVE', liveUrl: 'https://acme.io/resources/local-seo', publishedAt: 'Jan 05, 2025', views: 2150 },
];

export default function PublishingPage() {
  const [selectedChannel, setSelectedChannel] = useState<string>('all');
  const [syncing, setSyncing] = useState<string | null>(null);

  const handleManualSync = (id: string) => {
    setSyncing(id);
    setTimeout(() => setSyncing(null), 1200);
  };

  return (
    <DashboardLayout
      title="Publishing Center"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/settings" className="btn btn-secondary btn-sm">
            ⚙ Configure Channels
          </Link>
          <button className="btn btn-primary btn-sm" onClick={() => handleManualSync('all')}>
            {syncing === 'all' ? 'Syncing...' : '↻ Sync All Channels'}
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Publishing & CMS Distribution</h1>
        <p className="page-subtitle">Manage automated syndication to WordPress, Ghost, and headless CMS webhooks with scheduled release queues.</p>
      </div>

      {/* Connected Channel Cards */}
      <div className="grid-stats" style={{ marginBottom: 'var(--space-6)' }}>
        {mockChannels.map((channel) => (
          <div key={channel.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontSize: 24 }}>{channel.icon}</span>
                <span className={`badge ${channel.status === 'connected' ? 'badge-success' : 'badge-warning'}`}>
                  {channel.status === 'connected' ? 'Live & Synced' : 'Action Required'}
                </span>
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 4px 0' }}>{channel.name}</h3>
              <span style={{ fontSize: 12, color: 'var(--color-text-muted)', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {channel.url}
              </span>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border-soft)', paddingTop: 12, marginTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
                <span>{channel.publishedCount} articles</span>
                <span>{channel.lastSync}</span>
              </div>
              <button
                className="btn btn-ghost btn-sm"
                style={{ width: '100%', fontSize: 11 }}
                onClick={() => handleManualSync(channel.id)}
                disabled={syncing === channel.id}
              >
                {syncing === channel.id ? 'Syncing...' : 'Test Connection'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Scheduled Release Section */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>
              Publication Schedule & Release Queue
            </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', margin: '4px 0 0 0' }}>
              Articles scheduled for auto-release by the background scheduler.
            </p>
          </div>
          <Link href="/blogs" className="btn btn-secondary btn-sm">
            + Schedule Draft
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              background: 'var(--surface-app)',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 18 }}>⏱</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>The Complete Guide to Technical SEO for Beginners</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                  Scheduled to Ghost · Jan 18, 2025 at 09:00 AM UTC
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-sage">Auto-Release Armed</span>
              <button className="btn btn-ghost btn-sm" style={{ fontSize: 11 }}>
                Reschedule
              </button>
              <button className="btn btn-primary btn-sm" style={{ fontSize: 11 }}>
                Publish Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Distribution History Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>
              Recent Distribution History
            </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', margin: '4px 0 0 0' }}>
              Live audit logs of articles pushed across all integrated endpoints.
            </p>
          </div>

          <div className="tabs" style={{ margin: 0 }}>
            {['all', 'WordPress', 'Ghost', 'Webhook'].map((tab) => (
              <button
                key={tab}
                className={`tab ${selectedChannel === tab ? 'active' : ''}`}
                onClick={() => setSelectedChannel(tab)}
              >
                {tab === 'all' ? 'All Channels' : tab}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Article Title</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Published Date</th>
                <th>Total Views</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockPublishedLogs
                .filter((log) => selectedChannel === 'all' || log.channel === selectedChannel)
                .map((log) => (
                  <tr key={log.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{log.title}</div>
                    </td>
                    <td>
                      <span className="badge badge-cream">{log.channel}</span>
                    </td>
                    <td>
                      <span className={`badge ${log.status === 'LIVE' ? 'badge-success' : 'badge-sage'}`}>
                        {log.status}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{log.publishedAt}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600 }}>{log.views > 0 ? log.views.toLocaleString() : '—'}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {log.liveUrl ? (
                          <a
                            href={log.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-ghost btn-sm"
                            style={{ fontSize: 11, padding: '2px 8px', textDecoration: 'none' }}
                          >
                            ↗ Live Post
                          </a>
                        ) : (
                          <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Pending</span>
                        )}
                        <button
                          className="btn btn-secondary btn-sm"
                          style={{ fontSize: 11, padding: '2px 8px' }}
                          onClick={() => alert(`Re-syncing ${log.title}...`)}
                        >
                          ↻ Re-sync
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
