import React from 'react';

interface StatCardProps {
  value:     React.ReactNode;
  label:     string;
  change?:   string;
  changeDir?: 'up' | 'down' | 'neutral';
  rightSlot?: React.ReactNode;
  accentColor?: string;
}

export function StatCard({
  value,
  label,
  change,
  changeDir = 'neutral',
  rightSlot,
  accentColor,
}: StatCardProps) {
  return (
    <div
      className="stat-card"
      style={accentColor ? { '--accent': accentColor } as React.CSSProperties : undefined}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="stat-value">{value}</div>
          <div className="stat-label">{label}</div>
          {change && (
            <div
              className={`stat-change ${changeDir === 'up' ? 'up' : changeDir === 'down' ? 'down' : ''}`}
            >
              {change}
            </div>
          )}
        </div>
        {rightSlot && (
          <div style={{ flexShrink: 0, marginLeft: 'var(--space-3)' }}>
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
}
