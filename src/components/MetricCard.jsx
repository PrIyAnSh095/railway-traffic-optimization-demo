import React from 'react';

/**
 * MetricCard — Operational summary chip
 * Shows a labelled value with optional delta and unit.
 * Never uses "pts" — uses operationally meaningful units.
 */
export function MetricCard({ label, value, unit = '', delta, variant = 'default', subtitle }) {
  const variantStyles = {
    danger: {
      color: 'var(--red-bright)',
      bg: 'var(--red-bg)',
      border: 'var(--red-border)',
    },
    success: {
      color: 'var(--emerald-bright)',
      bg: 'var(--emerald-bg)',
      border: 'var(--emerald-border)',
    },
    cyan: {
      color: 'var(--cyan-bright)',
      bg: 'var(--cyan-bg)',
      border: 'var(--cyan-border)',
    },
    amber: {
      color: 'var(--amber-bright)',
      bg: 'var(--amber-bg)',
      border: 'var(--amber-border)',
    },
    default: {
      color: 'var(--text-main)',
      bg: 'var(--bg-card)',
      border: 'var(--border-subtle)',
    },
  };

  const s = variantStyles[variant] || variantStyles.default;

  return (
    <div
      className="metric-card"
      style={{ background: s.bg, borderColor: s.border }}
    >
      <span className="metric-label">{label}</span>
      <div className="metric-value-row">
        <span className="metric-value" style={{ color: s.color }}>
          {value}
        </span>
        {unit && <span className="metric-unit" style={{ color: s.color }}>{unit}</span>}
        {delta && (
          <span
            className="metric-delta"
            style={{ color: variant === 'danger' ? 'var(--red-bright)' : 'var(--emerald-bright)' }}
          >
            {delta}
          </span>
        )}
      </div>
      {subtitle && <span className="metric-subtitle">{subtitle}</span>}
    </div>
  );
}
