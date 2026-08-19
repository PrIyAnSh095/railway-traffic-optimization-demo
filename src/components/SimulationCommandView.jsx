import React from 'react';
import { RailwayNetwork } from './RailwayNetwork';
import { EventFeed } from './EventFeed';
import { OperationalImpactTable } from './OperationalImpactTable';
import {
  EVENT_FEED_EXISTING,
  EVENT_FEED_PROPOSED,
  EXISTING_APPROACH,
  PROPOSED_APPROACH,
} from '../data/mockRailwayData';

/**
 * SimulationCommandView
 * Full-width takeover shown when simulationState is 'running' or 'complete'.
 * Layout: large railway diagram / current step / operational impact table / event feed
 */
export function SimulationCommandView({
  approach,
  setApproach,
  simulationState,
  currentStepIndex,
  trains,
  onSelectTrain,
  resetSimulation,
  runSimulation,
}) {
  const isExisting = approach === 'existing';
  const activeData = isExisting ? EXISTING_APPROACH : PROPOSED_APPROACH;
  const eventFeed = isExisting ? EVENT_FEED_EXISTING : EVENT_FEED_PROPOSED;
  const currentStep = activeData.simulationSteps[currentStepIndex] || activeData.simulationSteps[0];
  const isComplete = simulationState === 'complete';
  const isRunning = simulationState === 'running';
  const cost = activeData.operationalCost;
  const perTrainCost = activeData.perTrainCost || [];

  return (
    <div className="sim-cmd-view" aria-label="Simulation Command View" role="region">
      {/* ── Top bar ── */}
      <div className="sim-cmd-topbar">
        <div className="sim-cmd-scenario">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--amber-bright)" strokeWidth="2" aria-hidden="true">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
          <span>
            <strong>Scenario:</strong> Train E operational hold near Crossover 04
          </span>
          <span className="sim-cmd-window">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Demo prediction window: 15:00–16:00
          </span>
        </div>

        {/* Approach tabs + controls */}
        <div className="sim-cmd-controls">
          <div className="sim-cmd-tabs" role="tablist">
            <button
              className={`sim-tab ${approach === 'existing' ? 'sim-tab--existing sim-tab--active' : ''}`}
              onClick={() => setApproach('existing')}
              role="tab"
              aria-selected={approach === 'existing'}
            >
              <span className="sim-tab-dot sim-tab-dot--red" />
              Existing Approach
            </button>
            <button
              className={`sim-tab ${approach === 'proposed' ? 'sim-tab--proposed sim-tab--active' : ''}`}
              onClick={() => setApproach('proposed')}
              role="tab"
              aria-selected={approach === 'proposed'}
            >
              <span className="sim-tab-dot sim-tab-dot--emerald" />
              Our Approach
            </button>
          </div>

          <button className="btn-secondary" onClick={resetSimulation}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 .49-3.5"/>
            </svg>
            Reset
          </button>

          {isComplete && (
            <button className="btn-primary" onClick={runSimulation} style={{ fontSize: '0.78rem', padding: '7px 14px' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Re-run
            </button>
          )}
        </div>
      </div>

      {/* ── Main simulation area: diagram + status ── */}
      <div className="sim-cmd-main">
        {/* Railway diagram — dominant visual */}
        <div className="sim-cmd-diagram">
          <RailwayNetwork
            trains={trains}
            approach={approach}
            simulationState={simulationState}
            currentStepIndex={currentStepIndex}
            onSelectTrain={onSelectTrain}
            expanded
          />
        </div>

        {/* Current step card */}
        <div className="sim-cmd-step-card">
          <div className="sim-step-header">
            <span className="sim-step-phase">
              {isRunning && '● SIMULATING'}
              {isComplete && '✓ COMPLETE'}
            </span>
            <span className="sim-step-num font-mono">
              Step {currentStepIndex + 1} / {activeData.simulationSteps.length}
            </span>
          </div>
          <div className="sim-step-label">{currentStep.label}</div>
          <div className="sim-step-desc">{currentStep.desc}</div>

          {/* Summary chips — shown on complete */}
          {isComplete && cost && (
            <div className="sim-cost-summary">
              <div className="sim-cost-chip sim-cost-chip--delay">
                <span className="sim-cost-value">{cost.totalDelayMinutes} min</span>
                <span className="sim-cost-label">Total network delay</span>
              </div>
              <div className="sim-cost-chip sim-cost-chip--services">
                <span className="sim-cost-value">{cost.affectedServices}</span>
                <span className="sim-cost-label">Services affected</span>
              </div>
              <div className="sim-cost-chip sim-cost-chip--conflicts">
                <span className="sim-cost-value">{cost.junctionConflicts}</span>
                <span className="sim-cost-label">Junction conflicts</span>
              </div>
              <div className="sim-cost-chip sim-cost-chip--recovery">
                <span className="sim-cost-value">{cost.networkRecoveryMinutes} min</span>
                <span className="sim-cost-label">Network recovery</span>
              </div>
              {cost.delayReductionPercent && (
                <div className="sim-cost-chip sim-cost-chip--saving">
                  <span className="sim-cost-value">−{cost.delayReductionPercent}</span>
                  <span className="sim-cost-label">vs Existing approach</span>
                </div>
              )}
              <div className="sim-cost-demo-label">{cost.label}</div>
            </div>
          )}
        </div>
      </div>

      {/* ── Lower section: operational impact table + event feed ── */}
      <div className="sim-cmd-lower">
        <div className="sim-cmd-table-col">
          <OperationalImpactTable perTrainCost={perTrainCost} trains={trains} />
        </div>
        <div className="sim-cmd-feed-col">
          <EventFeed
            events={eventFeed}
            currentStepIndex={currentStepIndex}
            simulationState={simulationState}
            approach={approach}
          />
        </div>
      </div>
    </div>
  );
}
