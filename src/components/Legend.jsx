import React from 'react';

export function Legend() {
  const legendItems = [
    { label: 'Normal / On-Schedule', color: '#10b981', desc: 'Nominal velocity & route clear' },
    { label: 'At Risk / Approaching', color: '#f59e0b', desc: 'Upstream movement monitoring' },
    { label: 'Conflict / Delay Cascade', color: '#ef4444', desc: 'Emergency halt or route obstruction' },
    { label: 'Selected Decision / Optimized', color: '#00f0ff', desc: 'Network-aware regulated dispatch' },
  ];

  return (
    <div className="legend-container" role="note" aria-label="Network Diagram Legend">
      <span style={{ fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-mono)', color: 'var(--text-main)', fontSize: '0.68rem' }}>
        STATUS KEY:
      </span>
      {legendItems.map((item) => (
        <div key={item.label} className="legend-item">
          <span className="legend-dot" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}></span>
          <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
