import React from 'react';
import { EXISTING_APPROACH } from '../data/mockRailwayData';
import { MetricCard } from './MetricCard';
import { SimulationProgress } from './SimulationProgress';
import { DominoFlowDiagram } from './DominoFlowDiagram';

export function ExistingApproach({ simulationState, currentStepIndex }) {
  const { headline, decision, summary, warning, operationalCost, reasoningSteps, simulationSteps } = EXISTING_APPROACH;
  const cost = operationalCost;

  return (
    <div className="workflow-card" id="panel-existing" role="tabpanel" aria-labelledby="tab-existing">
      <div className="workflow-header">
        <div>
          <h2 className="workflow-headline">
            <span className="workflow-status-dot workflow-status-dot--conflict" aria-hidden="true"/>
            {headline}
          </h2>
          <p className="workflow-desc">{summary}</p>
          <p className="workflow-decision-tag">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--amber-bright)" strokeWidth="2" aria-hidden="true">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            Decision: {decision}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <MetricCard
            label="TOTAL NETWORK DELAY"
            value={cost.totalDelayMinutes}
            unit=" min"
            variant="danger"
            subtitle={cost.label}
          />
          <MetricCard
            label="SERVICES AFFECTED"
            value={cost.affectedServices}
            variant="danger"
            subtitle="4 corridors"
          />
          <MetricCard
            label="JUNCTION CONFLICTS"
            value={cost.junctionConflicts}
            variant="danger"
            subtitle="Crossover locks"
          />
          <MetricCard
            label="NETWORK RECOVERY"
            value={cost.networkRecoveryMinutes}
            unit=" min"
            variant="amber"
            subtitle="Additional recovery"
          />
        </div>
      </div>

      {/* Execution Stepper */}
      <SimulationProgress
        steps={simulationSteps}
        currentStepIndex={currentStepIndex}
        simulationState={simulationState}
        approach="existing"
      />

      {/* Step-by-step reasoning */}
      <div className="reasoning-section">
        <div className="reasoning-label">Traditional Method — Reasoning Steps:</div>
        <ol className="reasoning-steps-list">
          {reasoningSteps.map((step, i) => (
            <li key={i} className="reasoning-step">
              <span className="reasoning-step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Domino cascade diagram */}
      <DominoFlowDiagram />

      {/* Limitation warning */}
      <div className="approach-limitation-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--red-bright)" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <div>
          <strong className="approach-limitation-title">Limitation:</strong>
          <p className="approach-limitation-text">{warning}</p>
        </div>
      </div>
    </div>
  );
}
