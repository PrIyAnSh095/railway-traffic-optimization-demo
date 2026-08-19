import React, { useState } from 'react';
import { SIMULATION_BOUNDARIES } from '../data/mockRailwayData';

export function SimulationBoundaries() {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="boundaries-panel" role="region" aria-label="Simulation Stopping Boundaries">
      <div
        className="boundaries-header"
        style={{ cursor: 'pointer', userSelect: 'none' }}
        onClick={() => setIsExpanded(!isExpanded)}
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsExpanded(!isExpanded)}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        <span>Simulation Boundaries & Convergence Controls</span>
        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          {isExpanded ? '▲ Collapse' : '▼ View Logic'}
        </span>
      </div>

      {isExpanded && (
        <>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-main)', background: 'rgba(0, 240, 255, 0.05)', borderLeft: '3px solid var(--cyan-primary)', padding: '6px 10px', borderRadius: '0 4px 4px 0' }}>
            <strong>Recursion Safeguard:</strong> The system does not calculate every future train forever. It evaluates a controlled decision window, then recalculates as conditions change.
          </p>

          <div className="boundaries-grid">
            {SIMULATION_BOUNDARIES.map((item) => (
              <div key={item.id} className="boundary-item">
                <div className="boundary-title">{item.title}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--cyan-bright)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                  {item.rule}
                </div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: '1.35' }}>
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
