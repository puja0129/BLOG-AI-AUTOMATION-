import React from 'react';

// ── Individual skeleton primitives ────────────────────────────────────────────
export function SkeletonLine({
  width  = '100%',
  height = 14,
  className = '',
  style = {},
}: {
  width?:    string | number;
  height?:   number;
  className?: string;
  style?:    React.CSSProperties;
}) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius: 999, ...style }}
    />
  );
}

// ── Stat card skeleton ─────────────────────────────────────────────────────────
export function SkeletonStat() {
  return (
    <div className="stat-card skeleton-card" style={{ gap: 0 }}>
      <SkeletonLine width={60} height={36} className="mb-4" />
      <SkeletonLine width={100} height={14} className="mb-2" />
      <SkeletonLine width={80} height={12} />
    </div>
  );
}

// ── Stats grid skeleton ────────────────────────────────────────────────────────
export function SkeletonStatsGrid() {
  return (
    <div className="grid-stats" style={{ marginBottom: 'var(--space-8)' }}>
      {[1, 2, 3, 4].map((i) => (
        <SkeletonStat key={i} />
      ))}
    </div>
  );
}

// ── Table skeleton ─────────────────────────────────────────────────────────────
export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="table-wrapper">
      <div style={{ padding: 'var(--space-3) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)', background: 'var(--surface-card-alt)' }}>
        <SkeletonLine width={200} height={12} />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          style={{
            padding: 'var(--space-4) var(--space-5)',
            borderBottom: i < rows - 1 ? '1px solid var(--color-border-soft)' : 'none',
            display: 'flex',
            gap: 'var(--space-5)',
            alignItems: 'center',
          }}
        >
          <SkeletonLine width="40%" height={13} />
          <SkeletonLine width={60} height={22} style={{ borderRadius: 999 }} />
          <SkeletonLine width={80} height={13} />
          <SkeletonLine width={60} height={13} />
        </div>
      ))}
    </div>
  );
}

// ── Card skeleton ──────────────────────────────────────────────────────────────
export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="card skeleton-card">
      <SkeletonLine width="60%" height={18} className="mb-4" />
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonLine
          key={i}
          width={i === lines - 1 ? '70%' : '100%'}
          height={13}
          className="mb-2"
        />
      ))}
    </div>
  );
}

// ── Activity skeleton ──────────────────────────────────────────────────────────
export function SkeletonActivity({ rows = 4 }: { rows?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
          <div
            className="skeleton"
            style={{ width: 28, height: 28, borderRadius: 'var(--radius-sm)', flexShrink: 0 }}
          />
          <div style={{ flex: 1 }}>
            <SkeletonLine width="80%" height={12} className="mb-1" />
            <SkeletonLine width={50} height={10} />
          </div>
        </div>
      ))}
    </div>
  );
}
