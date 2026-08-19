import React, { useState, useEffect } from 'react';
import { useSimulation } from './hooks/useSimulation';
import { AppHeader } from './components/AppHeader';
import { ControlToolbar } from './components/ControlToolbar';
import { RailwayNetwork } from './components/RailwayNetwork';
import { IncidentPanel } from './components/IncidentPanel';
import { ApproachToggle } from './components/ApproachToggle';
import { ProposedApproach } from './components/ProposedApproach';
import { ExistingApproach } from './components/ExistingApproach';
import { MetricCard } from './components/MetricCard';
import { SimulationCommandView } from './components/SimulationCommandView';
import { TrainInspectorModal } from './components/TrainInspectorModal';

export function App() {
  const {
    approach,
    setApproach,
    simulationState,
    currentStepIndex,
    totalSteps,
    activeApproachData,
    trains,
    selectedCandidate,
    setSelectedCandidate,
    runSimulation,
    resetSimulation,
  } = useSimulation();

  const [selectedTrain, setSelectedTrain] = useState(null);

  // Apply persisted theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('rto-theme');
    if (savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const isSimActive = simulationState === 'running' || simulationState === 'complete';
  const cost = activeApproachData.operationalCost || {};

  return (
    <div className="app-container">
      {/* ── Header ── */}
      <AppHeader simulationState={simulationState} approach={approach} />

      {/* ── Control Toolbar ── */}
      <ControlToolbar
        simulationState={simulationState}
        approach={approach}
        runSimulation={runSimulation}
        resetSimulation={resetSimulation}
        currentStepIndex={currentStepIndex}
        totalSteps={totalSteps}
      />

      {/* ── SIMULATION COMMAND VIEW — full-width takeover ── */}
      {isSimActive ? (
        <SimulationCommandView
          approach={approach}
          setApproach={setApproach}
          simulationState={simulationState}
          currentStepIndex={currentStepIndex}
          trains={trains}
          onSelectTrain={setSelectedTrain}
          resetSimulation={resetSimulation}
          runSimulation={runSimulation}
        />
      ) : (
        <>
          {/* ── IDLE STATE: Main Control Room Grid ── */}
          <main className="dashboard-grid">
            {/* Left: Network Diagram */}
            <section className="network-area" aria-label="Railway Grid Section">
              <RailwayNetwork
                trains={trains}
                approach={approach}
                simulationState={simulationState}
                currentStepIndex={currentStepIndex}
                onSelectTrain={setSelectedTrain}
              />
            </section>

            {/* Right Sidebar */}
            <aside className="sidebar-area" aria-label="Dispatch Incident & Strategy Panel">
              <IncidentPanel />

              <ApproachToggle
                approach={approach}
                onChangeApproach={setApproach}
              />

              {/* Quick Strategy Overview Card */}
              <div className="card-panel">
                <div className="card-header">
                  <h3 className="card-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-bright)" strokeWidth="2" aria-hidden="true">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                    </svg>
                    Strategy Overview
                  </h3>
                  <span className="font-mono" style={{
                    fontSize: '0.68rem',
                    color: approach === 'proposed' ? 'var(--emerald-bright)' : 'var(--red-bright)',
                  }}>
                    {approach === 'proposed' ? 'OPTIMISED' : 'REACTIVE'}
                  </span>
                </div>

                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {approach === 'proposed'
                    ? 'System analyses a 3-phase temporal horizon and selects Option B (Hold/Slow R) to absorb delay upstream, achieving the lowest total network delay.'
                    : 'Emergency halt issued to Train E. Resolves the immediate junction conflict but sparks cascading delays to trailing and crossing trains.'}
                </p>

                <div className="metric-row">
                  <MetricCard
                    label="TOTAL DELAY"
                    value={cost.totalDelayMinutes || '—'}
                    unit=" min"
                    variant={approach === 'proposed' ? 'success' : 'danger'}
                    delta={approach === 'proposed' ? `−${cost.delayReductionPercent}` : null}
                    subtitle="Demo simulation values"
                  />
                  <MetricCard
                    label="SERVICES AFFECTED"
                    value={cost.affectedServices || '—'}
                    variant={approach === 'proposed' ? 'cyan' : 'danger'}
                    subtitle={`${cost.junctionConflicts || 0} junction conflicts`}
                  />
                </div>
              </div>
            </aside>
          </main>

          {/* ── Lower Workflow Section ── */}
          <section className="lower-workflow-area" aria-label="Detailed Approach Workflow Section">
            {approach === 'proposed' ? (
              <ProposedApproach
                simulationState={simulationState}
                currentStepIndex={currentStepIndex}
                selectedCandidate={selectedCandidate}
                onSelectCandidate={setSelectedCandidate}
              />
            ) : (
              <ExistingApproach
                simulationState={simulationState}
                currentStepIndex={currentStepIndex}
              />
            )}
          </section>
        </>
      )}

      {/* ── Train Inspector Modal ── */}
      <TrainInspectorModal
        train={selectedTrain}
        onClose={() => setSelectedTrain(null)}
      />
    </div>
  );
}

export default App;
