import React from 'react';
import { PROPOSED_APPROACH } from '../data/mockRailwayData';

export function CandidateActions({ selectedCandidate, onSelectCandidate, simulationState }) {
  const { candidateActions, operationalCost } = PROPOSED_APPROACH;
  const isDone = simulationState === 'complete';
  const maxDelay = 30; // reference ceiling for bar

  return (
    <div className="card-panel">
      <div className="card-header">
        <h3 className="card-title">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-bright)" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7"/>
            <rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/>
          </svg>
          Candidate Dispatch Evaluations
        </h3>
        <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--emerald-bright)' }}>
          OBJECTIVE: MINIMISE TOTAL NETWORK DELAY
        </span>
      </div>

      <div className="candidate-grid" role="radiogroup" aria-label="Candidate action comparison">
        {candidateActions.map((opt) => {
          const isWinner = opt.isRecommended;
          const isSelected = selectedCandidate === opt.id || (isDone && isWinner);
          const barPct = Math.round((opt.predictedDelayMinutes / maxDelay) * 100);

          return (
            <div
              key={opt.id}
              className={`candidate-card ${isWinner ? 'winner' : 'loser'}`}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onClick={() => onSelectCandidate && onSelectCandidate(opt.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectCandidate && onSelectCandidate(opt.id);
                }
              }}
            >
              <div className="candidate-top">
                <div className="candidate-name">
                  <span>{opt.title}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>({opt.label})</span>
                </div>
                {isWinner && (
                  <span className="winner-badge">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    RECOMMENDED
                  </span>
                )}
              </div>

              <div className="candidate-action-text">{opt.summary}</div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                {opt.detail}
              </p>

              {/* Delay bar */}
              <div className="candidate-impact-meter">
                <div className="meter-header">
                  <span>Predicted total network delay</span>
                  <span style={{ fontWeight: 700, color: isWinner ? 'var(--emerald-bright)' : 'var(--red-bright)' }}>
                    {opt.predictedDelayMinutes} min
                  </span>
                </div>
                <div className="meter-bar-track" role="meter" aria-valuenow={opt.predictedDelayMinutes} aria-valuemin="0" aria-valuemax={maxDelay} aria-label={`${opt.predictedDelayMinutes} minutes predicted delay`}>
                  <div
                    className={`meter-bar-fill ${isWinner ? 'fill-emerald' : 'fill-red'}`}
                    style={{ width: `${barPct}%` }}
                  />
                </div>
                <div className="meter-demo-label">Demo simulation values</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', paddingTop: '4px' }}>
                <span>Services affected: {opt.affectedServices}</span>
                <span>Junction conflicts: {opt.junctionConflicts}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison banner */}
      <div className="comparison-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="comparison-check-icon">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
            SELECTED: OPTION B — HOLD / SLOW R — MINIMUM OVERALL NETWORK DELAY
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>TOTAL DELAY:</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--emerald-bright)', fontFamily: 'var(--font-mono)' }}>
            {operationalCost.totalDelayMinutes} min
          </span>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--emerald-bright)', background: 'var(--emerald-bg)', border: '1px solid var(--emerald-border)', padding: '2px 7px', borderRadius: '4px' }}>
            −{operationalCost.delayReductionPercent} vs Option A
          </span>
        </div>
      </div>
    </div>
  );
}
