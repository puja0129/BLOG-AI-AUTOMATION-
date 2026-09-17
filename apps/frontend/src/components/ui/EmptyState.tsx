import React from 'react';
import Link from 'next/link';

interface EmptyStateProps {
  icon?:       string;
  title:       string;
  description?: string;
  actionLabel?: string;
  actionHref?:  string;
  onAction?:   () => void;
}

export function EmptyState({
  icon         = '◎',
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <div className="empty-state-title">{title}</div>
      {description && <p className="empty-state-desc">{description}</p>}
      {actionLabel && (
        actionHref ? (
          <Link href={actionHref} className="btn btn-primary">
            {actionLabel}
          </Link>
        ) : (
          <button className="btn btn-primary" onClick={onAction}>
            {actionLabel}
          </button>
        )
      )}
    </div>
  );
}
