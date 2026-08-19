import React from 'react';

export function SimulationProgress({
  steps,
  currentStepIndex,
  simulationState,
  approach,
}) {
  return (
    <div className="progress-stepper" role="progressbar" aria-label="Simulation Execution Steps">
      {steps.map((step, idx) => {
        const isCompleted = simulationState === 'complete' || (simulationState === 'running' && idx < currentStepIndex);
        const isActive = simulationState === 'running' && idx === currentStepIndex;

        return (
          <React.Fragment key={step.id}>
            <div className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
              <div
                className={`step-number ${isActive ? 'step-active' : ''} ${isCompleted ? 'step-done' : ''}`}
                style={
                  approach === 'proposed' && idx === 4 && (isCompleted || isActive)
                    ? {
                        background: 'var(--emerald-primary)',
                        color: 'var(--text-inverse)',
                        borderColor: 'var(--emerald-bright)',
                        boxShadow: '0 0 12px rgba(16, 185, 129, 0.6)',
                      }
                    : {}
                }
              >
                {isCompleted || (approach === 'proposed' && idx === 4 && (isCompleted || isActive)) ? (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (
                  idx + 1
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={approach === 'proposed' && idx === 4 && (isCompleted || isActive) ? { color: 'var(--emerald-bright)', fontWeight: 700 } : {}}>
                  {step.label}
                </span>
                {isActive && (
                  <span style={{ fontSize: '0.62rem', color: 'var(--cyan-bright)', opacity: 0.9 }}>
                    {step.desc}
                  </span>
                )}
              </div>
            </div>

            {idx < steps.length - 1 && (
              <div
                style={{
                  height: 1,
                  flex: 1,
                  minWidth: 16,
                  background: isCompleted ? 'var(--emerald-primary)' : 'var(--border-subtle)',
                  transition: 'background var(--transition-normal)',
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
