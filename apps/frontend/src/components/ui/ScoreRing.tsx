'use client';

import React from 'react';

interface ScoreRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  showValue?: boolean;
  color?: string;
}

export default function ScoreRing({
  value,
  size = 80,
  strokeWidth = 6,
  label,
  showValue = true,
  color,
}: ScoreRingProps) {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(100, Math.max(0, value));
  const offset = circumference - (clampedValue / 100) * circumference;

  const getColor = () => {
    if (color) return color;
    if (clampedValue >= 80) return '#A4B59A';  // sage
    if (clampedValue >= 60) return '#C4A265';  // warning
    return '#A0584A';                           // error
  };

  const fontSize = size < 60 ? size * 0.22 : size * 0.2;

  return (
    <div className="score-ring-container">
      <div className="score-ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-cream-warm)"
            strokeWidth={strokeWidth}
          />
          {/* Progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        {showValue && (
          <span
            className="score-ring-value"
            style={{ fontSize, fontWeight: 700 }}
          >
            {Math.round(clampedValue)}
          </span>
        )}
      </div>
      {label && <span className="score-ring-label">{label}</span>}
    </div>
  );
}
