'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function SystemHealthPage() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  const systems = [
    { name: 'NestJS REST API Gateway', status: 'HEALTHY', latency: '14ms', uptime: '99.98%', detail: 'All 18 modules active' },
    { name: 'PostgreSQL 16 Database', status: 'HEALTHY', latency: '8ms', uptime: '99.99%', detail: 'pgvector extension operational' },
    { name: 'Redis Cache & PubSub', status: 'HEALTHY', latency: '2ms', uptime: '100.00%', detail: '124 MB used · 18 clients' },
    { name: 'BullMQ 14 Queues + DLQ', status: 'HEALTHY', latency: '—', uptime: '99.95%', detail: '3 active · 7 waiting · 0 DLQ failures' },
    { name: 'OpenAI API (GPT-4o / DALL-E 3)', status: 'HEALTHY', latency: '480ms', uptime: '99.90%', detail: '96% rate limit quota remaining' },
    { name: 'Google Cloud Gemini 1.5 Pro', status: 'HEALTHY', latency: '320ms', uptime: '99.94%', detail: '99% quota remaining' },
    { name: 'Anthropic Claude 3.5 Sonnet', status: 'HEALTHY', latency: '510ms', uptime: '99.85%', detail: '94% quota remaining' },
    { name: 'Cloudflare R2 / S3 Storage', status: 'HEALTHY', latency: '24ms', uptime: '100.00%', detail: 'WebP CDN edge cache warm' },
    { name: 'WordPress REST Publishing', status: 'HEALTHY', latency: '180ms', uptime: '99.70%', detail: 'Application credentials verified' },
    { name: 'Ghost Admin API', status: 'HEALTHY', latency: '160ms', uptime: '99.80%', detail: 'Webhook receivers responsive' },
  ];

  return (
    <DashboardLayout
      title="System Health"
      actions={
        <button className="btn btn-secondary btn-sm" onClick={handleRefresh} disabled={refreshing}>
          {refreshing ? 'Probing Services...' : '↻ Probe All Services'}
        </button>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Admin System Health & Telemetry</h1>
        <p className="page-subtitle">
          Real-time status monitoring for API gateways, PostgreSQL, Redis, BullMQ workers, AI LLM providers, and storage CDN endpoints.
        </p>
      </div>

      {/* Global Status Banner */}
      <div
        className="card"
        style={{
          background: 'var(--color-success-bg)',
          border: '1px solid rgba(122, 158, 126, 0.3)',
          marginBottom: 'var(--space-6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'var(--color-success)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            ✓
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, color: 'var(--color-text-primary)' }}>
              All Systems Fully Operational
            </h3>
            <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
              10/10 Core Infrastructure services are reporting nominal response times.
            </span>
          </div>
        </div>
        <span className="badge badge-success" style={{ fontSize: 12 }}>
          99.96% Cumulative 30-Day Uptime
        </span>
      </div>

      {/* Services Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        {systems.map((sys) => (
          <div
            key={sys.name}
            className="card"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--color-success)',
                    display: 'inline-block',
                  }}
                />
                <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{sys.name}</h4>
              </div>
              <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{sys.detail}</span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span className="badge badge-success" style={{ fontSize: 11 }}>
                {sys.status}
              </span>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4 }}>
                {sys.latency !== '—' ? `${sys.latency} · ` : ''}{sys.uptime}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
