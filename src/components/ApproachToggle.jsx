import React from 'react';

export function ApproachToggle({ approach, onChangeApproach }) {
  return (
    <div className="card-panel" role="region" aria-labelledby="approach-toggle-title">
      <div className="card-header">
        <h2 id="approach-toggle-title" className="card-title">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-bright)" strokeWidth="2">
            <polyline points="16 3 21 3 21 8"/>
            <line x1="4" y1="20" x2="21" y2="3"/>
            <polyline points="21 16 21 21 16 21"/>
            <line x1="15" y1="15" x2="21" y2="21"/>
            <line x1="4" y1="4" x2="9" y2="9"/>
          </svg>
          Decision Strategy Model
        </h2>
        <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
          SELECT APPROACH
        </span>
      </div>

      <div
        className="toggle-container"
        role="tablist"
        aria-label="Dispatch approach strategy selector"
      >
        <button
          type="button"
          role="tab"
          id="tab-proposed"
          aria-selected={approach === 'proposed'}
          aria-controls="panel-proposed"
          className={`toggle-button ${approach === 'proposed' ? 'active-proposed' : ''}`}
          onClick={() => onChangeApproach('proposed')}
        >
          <span className="toggle-label">Our Approach</span>
          <span className="toggle-badge">Network-Aware Simulation</span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-existing"
          aria-selected={approach === 'existing'}
          aria-controls="panel-existing"
          className={`toggle-button ${approach === 'existing' ? 'active-existing' : ''}`}
          onClick={() => onChangeApproach('existing')}
        >
          <span className="toggle-label">Existing Approach</span>
          <span className="toggle-badge">Reactive Local Halt</span>
        </button>
      </div>
    </div>
  );
}
