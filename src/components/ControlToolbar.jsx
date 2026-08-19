import React from 'react';

export function ControlToolbar({
  simulationState,
  approach,
  runSimulation,
  resetSimulation,
  currentStepIndex,
  totalSteps,
}) {
  const isRunning = simulationState === 'running';

  return (
    <div className="control-toolbar" role="toolbar" aria-label="Simulation Controls">
      <div className="toolbar-group">
        <button
          type="button"
          className="btn-primary"
          onClick={runSimulation}
          disabled={isRunning}
          aria-label={isRunning ? 'Simulation in progress' : 'Run simulation analysis'}
        >
          {isRunning ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="spin-icon">
                <circle cx="12" cy="12" r="10" strokeDasharray="32" strokeDashoffset="12"/>
              </svg>
              <span>Evaluating Network...</span>
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              <span>Run Simulation</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="btn-secondary"
          onClick={resetSimulation}
          disabled={isRunning && simulationState === 'idle'}
          aria-label="Reset simulation to initial conflict state"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          <span>Reset</span>
        </button>
      </div>

      <div className="toolbar-group">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
          <span>MODE:</span>
          <span style={{ color: approach === 'proposed' ? 'var(--cyan-bright)' : 'var(--red-bright)', fontWeight: 700 }}>
            {approach === 'proposed' ? 'NETWORK-AWARE (OUR APPROACH)' : 'REACTIVE DISPATCH (EXISTING)'}
          </span>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <span>STEP:</span>
          <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>
            {simulationState === 'idle' ? 'STANDBY' : `${currentStepIndex + 1} / ${totalSteps}`}
          </span>
        </div>
      </div>
    </div>
  );
}
