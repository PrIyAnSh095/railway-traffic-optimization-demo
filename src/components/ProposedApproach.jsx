import React from 'react';
import { PROPOSED_APPROACH } from '../data/mockRailwayData';
import { MetricCard } from './MetricCard';
import { SimulationProgress } from './SimulationProgress';
import { ProposedDominoFlowDiagram } from './ProposedDominoFlowDiagram';

export function ProposedApproach({
  simulationState,
  currentStepIndex,
}) {
  const {
    headline, decision, summary, operationalCost,
    reasoningSteps, simulationSteps,
  } = PROPOSED_APPROACH;
  const cost = operationalCost;

  return (
    <div className="workflow-card" id="panel-proposed" role="tabpanel" aria-labelledby="tab-proposed">
      {/* ── Workflow Header ── */}
      <div className="workflow-header">
        <div>
          <h2 className="workflow-headline">
            <span className="workflow-status-dot workflow-status-dot--proposed" aria-hidden="true"/>
            {headline}
          </h2>
          <p className="workflow-desc">{summary}</p>
          <p className="workflow-decision-tag workflow-decision-tag--proposed">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--emerald-bright)" strokeWidth="2" aria-hidden="true">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            ⚡ Decision: {decision}
          </p>
        </div>

        {/* Top-Right Metric Cards */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <MetricCard
            label="TOTAL NETWORK DELAY"
            value={cost.totalDelayMinutes}
            unit=" min"
            variant="success"
            subtitle={cost.label}
          />
          <MetricCard
            label="SERVICES AFFECTED"
            value={cost.affectedServices}
            variant="cyan"
            subtitle="Controlled impact"
          />
          <MetricCard
            label="JUNCTION CONFLICTS"
            value={cost.junctionConflicts}
            variant="success"
            subtitle="Crossover protected"
          />
          <MetricCard
            label="NETWORK RECOVERY"
            value={cost.networkRecoveryMinutes}
            unit=" min"
            variant="success"
            subtitle="Faster stabilization"
          />
        </div>
      </div>

      {/* ── Progress Stepper across the top ── */}
      <SimulationProgress
        steps={simulationSteps}
        currentStepIndex={currentStepIndex}
        simulationState={simulationState}
        approach="proposed"
      />

      {/* ── Section Heading & Reasoning Steps ── */}
      <div className="reasoning-section">
        <div className="reasoning-label" style={{ color: 'var(--cyan-bright)' }}>
          NETWORK-AWARE METHOD — REASONING STEPS:
        </div>
        <ol className="reasoning-steps-list reasoning-steps-list--proposed">
          {reasoningSteps.map((step, i) => (
            <li key={i} className="reasoning-step reasoning-step--proposed">
              <span className="reasoning-step-num reasoning-step-num--proposed">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* ── Domino Effect Analysis Diagram ── */}
      <ProposedDominoFlowDiagram
        simulationState={simulationState}
        currentStepIndex={currentStepIndex}
      />

      {/* ── Bottom Green/Teal Success Panel ── */}
      <div className="approach-success-box">
        <div className="approach-success-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--emerald-bright)" strokeWidth="2.5" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          ✓ Why this decision is better
        </div>
        <p className="approach-success-text">
          The system calculates the domino effect before acting. It compares the cost of delaying R now against the downstream cost of delaying T, ST, platform movements, and junction crossings later.
        </p>
        <div className="approach-success-result-row">
          <div><strong>Selected action:</strong> Hold / Slow R before Crossover 04</div>
          <div><strong>Result:</strong> 16 minutes total simulated network delay, compared with 24 minutes for Stop E.</div>
        </div>

        {/* Compact simulation boundary note inside bottom panel */}
        <div className="approach-success-boundary-note">
          <strong>Controlled analysis window:</strong> 60-minute prediction horizon · direct dependencies + 2 propagation hops · recalculates after the next dispatch event.
        </div>
      </div>
    </div>
  );
}
