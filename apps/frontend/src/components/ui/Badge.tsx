import React from 'react';

// ── StatusBadge ───────────────────────────────────────────────────────────────
const statusMap: Record<string, { label: string; cls: string }> = {
  PUBLISHED:   { label: 'Published',  cls: 'badge-success' },
  DRAFT:       { label: 'Draft',      cls: 'badge-cream'   },
  IN_PROGRESS: { label: 'Generating', cls: 'badge-info'    },
  REVIEW:      { label: 'In Review',  cls: 'badge-warning' },
  SCHEDULED:   { label: 'Scheduled',  cls: 'badge-sage'    },
  FAILED:      { label: 'Failed',     cls: 'badge-error'   },
  COMPLETED:   { label: 'Completed',  cls: 'badge-success' },
  IN_REVIEW:   { label: 'In Review',  cls: 'badge-warning' },
  PAUSED:      { label: 'Paused',     cls: 'badge-cream'   },
};

export function StatusBadge({ status }: { status: string }) {
  const { label, cls } = statusMap[status] ?? { label: status, cls: 'badge-cream' };
  return <span className={`badge ${cls}`}>{label}</span>;
}

// ── Badge ─────────────────────────────────────────────────────────────────────
type BadgeVariant = 'sage' | 'cream' | 'success' | 'warning' | 'error' | 'info';

export function Badge({
  variant = 'cream',
  children,
  className = '',
}: {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`badge badge-${variant} ${className}`}>{children}</span>
  );
}
