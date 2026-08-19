import React from 'react';

/**
 * ProposedDominoFlowDiagram
 * Clean SVG dependency diagram matching the prompt structure for the Proposed Method:
 *
 *                      ┌─────────────────────────┐
 *                      │  E INCIDENT             │
 *                      │  Crossover 04 hold      │
 *                      └────────────┬────────────┘
 *                                   │
 *                      System maps complete impact
 *                                   │
 *          ┌────────────────────────┼────────────────────────┐
 *          │                        │                        │
 *          ▼                        ▼                        ▼
 * ┌──────────────────────┐  ┌──────────────────────┐  ┌─────────────────────────┐
 * │ R: Controlled hold   │  │ Crossover 04          │  │ T: Future slot          │
 * │ before junction      │  │ cleared safely        │  │ protected               │
 * │ Safe buffer: 5 min   │  │ No second train enters│  │ Residual delay: 4 min  │
 * └────────────┬─────────┘  └──────────────────────┘  └────────────┬────────────┘
 *              │                                                     │
 *              ▼                                                     ▼
 * ┌──────────────────────┐                            ┌─────────────────────────┐
 * │ Platform / loop      │                            │ ST: Downstream impact   │
 * │ occupancy            │                            │ reduced                 │
 * │ Only minor           │                            │ Residual delay: 2 min   │
 * │ resequencing         │                            └─────────────────────────┘
 * │ Additional           │
 * │ recovery: 3 min      │
 * └──────────────────────┘
 */
export function ProposedDominoFlowDiagram({ simulationState, currentStepIndex }) {
  const isDone = simulationState === 'complete';
  const step = isDone ? 5 : (simulationState === 'running' ? currentStepIndex : 5);

  return (
    <div className="domino-flow-wrapper" role="img" aria-label="Proposed Method Domino Effect Analysis Diagram">
      <div className="domino-flow-label" style={{ color: 'var(--emerald-bright)' }}>
        <span style={{ fontSize: '1.1rem', marginRight: '4px' }}>◌</span>
        DOMINO EFFECT ANALYSIS — PROPOSED METHOD
      </div>

      <svg
        className="domino-svg domino-svg--proposed"
        viewBox="0 0 760 300"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <marker id="arrow-cyan-prop" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#22d3ee" />
          </marker>
          <marker id="arrow-emerald-prop" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
          </marker>
        </defs>

        {/* ── ROOT NODE: E INCIDENT ── */}
        <g className="diagram-node" opacity={step >= 0 ? 1 : 0.4} style={{ transition: 'all 0.4s ease' }}>
          <rect x="270" y="10" width="220" height="46" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="380" y="28" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="800" fontFamily="var(--font-mono)">E INCIDENT</text>
          <text x="380" y="44" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="var(--font-mono)">Crossover 04 hold</text>
        </g>

        {/* ── Vertical Connector with Label ── */}
        <g className="diagram-connector" opacity={step >= 0 ? 1 : 0.3}>
          <line x1="380" y1="56" x2="380" y2="92" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} />
          <rect x="285" y="66" width="190" height="20" rx="10" fill="var(--bg-panel)" stroke="rgba(8,145,178,0.6)" strokeWidth="1.2" />
          <text x="380" y="79" textAnchor="middle" fill="var(--cyan-bright)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">
            System maps complete impact
          </text>
        </g>

        {/* ── Horizontal Branch Line ── */}
        <g className="diagram-branches" opacity={step >= 1 ? 1 : 0.2} style={{ transition: 'opacity 0.4s ease' }}>
          <line x1="110" y1="92" x2="650" y2="92" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} />
          {/* Vertical drops to 3 columns */}
          <line x1="110" y1="92" x2="110" y2="114" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} markerEnd="url(#arrow-cyan-prop)" />
          <line x1="380" y1="92" x2="380" y2="114" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} markerEnd="url(#arrow-cyan-prop)" />
          <line x1="650" y1="92" x2="650" y2="114" stroke="#0891b2" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} markerEnd="url(#arrow-cyan-prop)" />
        </g>

        {/* ── COLUMN 1: R Controlled Hold & Platform Box ── */}
        <g className="diagram-node" opacity={step >= 1 ? 1 : 0.3} style={{ transition: 'all 0.4s ease' }}>
          <rect x="15" y="115" width="190" height="56" rx="6" fill="rgba(8,145,178,0.12)" stroke="#0891b2" strokeWidth="1.5" />
          <text x="110" y="133" textAnchor="middle" fill="var(--cyan-bright)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">R: Controlled hold</text>
          <text x="110" y="147" textAnchor="middle" fill="var(--text-main)" fontSize="8.5" fontFamily="var(--font-sans)">before junction</text>
          <text x="110" y="161" textAnchor="middle" fill="#0891b2" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">Safe buffer: 5 min</text>

          {/* Arrow down to Platform box */}
          <line x1="110" y1="171" x2="110" y2="198" stroke="#059669" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} markerEnd="url(#arrow-emerald-prop)" />

          {/* Small emerald/cyan box below R */}
          <rect x="15" y="198" width="190" height="74" rx="6" fill="rgba(5,150,105,0.11)" stroke="#059669" strokeWidth="1.4" />
          <text x="110" y="215" textAnchor="middle" fill="var(--emerald-bright)" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">Platform / loop occupancy</text>
          <text x="110" y="230" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-sans)">Only minor resequencing</text>
          <text x="110" y="244" textAnchor="middle" fill="var(--emerald-bright)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">Additional recovery: 3 min</text>
        </g>

        {/* ── COLUMN 2: Crossover 04 Cleared ── */}
        <g className="diagram-node" opacity={step >= 2 ? 1 : 0.3} style={{ transition: 'all 0.4s ease' }}>
          <rect x="270" y="115" width="220" height="56" rx="6" fill="rgba(5,150,105,0.13)" stroke="#059669" strokeWidth="1.5" />
          <text x="380" y="133" textAnchor="middle" fill="var(--emerald-bright)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">Crossover 04</text>
          <text x="380" y="147" textAnchor="middle" fill="var(--text-main)" fontSize="8.5" fontFamily="var(--font-sans)">cleared safely</text>
          <text x="380" y="161" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">No second train enters</text>
        </g>

        {/* ── COLUMN 3: T Future Slot & ST Downstream ── */}
        <g className="diagram-node" opacity={step >= 2 ? 1 : 0.3} style={{ transition: 'all 0.4s ease' }}>
          <rect x="545" y="115" width="210" height="56" rx="6" fill="rgba(5,150,105,0.11)" stroke="#059669" strokeWidth="1.5" />
          <text x="650" y="133" textAnchor="middle" fill="var(--emerald-bright)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">T: Future slot</text>
          <text x="650" y="147" textAnchor="middle" fill="var(--text-main)" fontSize="8.5" fontFamily="var(--font-sans)">protected</text>
          <text x="650" y="161" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">Residual delay: 4 min</text>

          {/* Arrow down to ST */}
          <line x1="650" y1="171" x2="650" y2="198" stroke="#059669" strokeWidth="2" strokeDasharray="5 3" style={{ animation: 'dash-flow 1.5s linear infinite' }} markerEnd="url(#arrow-emerald-prop)" />

          <rect x="545" y="198" width="210" height="56" rx="6" fill="rgba(5,150,105,0.08)" stroke="var(--emerald-bright)" strokeWidth="1.4" strokeDasharray="5 3" />
          <text x="650" y="216" textAnchor="middle" fill="var(--emerald-bright)" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">ST: Downstream impact</text>
          <text x="650" y="230" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-sans)">reduced</text>
          <text x="650" y="244" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">Residual delay: 2 min</text>
        </g>
      </svg>

      {/* Caption Message below diagram */}
      <div className="domino-flow-message">
        The system intentionally absorbs a small delay at a safe location behind the conflict, instead of allowing the delay to spread unpredictably through the network.
      </div>
    </div>
  );
}
