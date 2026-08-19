import React from 'react';

/**
 * DominoFlowDiagram
 * SVG branch diagram showing how the existing approach triggers a cascade.
 */
export function DominoFlowDiagram() {
  return (
    <div className="domino-flow-wrapper" role="img" aria-label="Domino effect cascade diagram for the existing approach">
      <div className="domino-flow-label">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--red-bright)" strokeWidth="2" aria-hidden="true">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        Cascade Dependency Flow — Traditional Method
      </div>
      <svg
        className="domino-svg"
        viewBox="0 0 560 220"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <marker id="arrow-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#f43f5e" />
          </marker>
          <marker id="arrow-amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Root node: E incident */}
        <g>
          <rect x="10" y="80" width="120" height="40" rx="6" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" strokeWidth="1.5" />
          <text x="70" y="96" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">E INCIDENT</text>
          <text x="70" y="110" textAnchor="middle" fill="#f43f5e" fontSize="8.5" fontFamily="var(--font-mono)">Crossover 04 hold</text>
        </g>

        {/* Connector vertical from root */}
        <line x1="130" y1="100" x2="150" y2="100" stroke="#e11d48" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} />
        <line x1="150" y1="50" x2="150" y2="180" stroke="#e11d48" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} />

        {/* Branch 1: R waits behind junction */}
        <line x1="150" y1="50" x2="170" y2="50" stroke="#e11d48" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} markerEnd="url(#arrow-red)" />
        <rect x="170" y="28" width="155" height="44" rx="6" fill="rgba(244,63,94,0.09)" stroke="#e11d48" strokeWidth="1.2" />
        <text x="248" y="46" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">R: Waits behind junction</text>
        <text x="248" y="60" textAnchor="middle" fill="#f43f5e" fontSize="8.5" fontFamily="var(--font-mono)">Following-train wait: 4 min</text>

        {/* Branch 2: T loses reservation */}
        <line x1="150" y1="115" x2="170" y2="115" stroke="#e11d48" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} markerEnd="url(#arrow-red)" />
        <rect x="170" y="93" width="165" height="44" rx="6" fill="rgba(244,63,94,0.09)" stroke="#e11d48" strokeWidth="1.2" />
        <text x="253" y="111" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">T: Loses crossing slot</text>
        <text x="253" y="125" textAnchor="middle" fill="#f43f5e" fontSize="8.5" fontFamily="var(--font-mono)">Route reservation conflict: 6 min</text>

        {/* Sub-branch: ST inherits from T */}
        <line x1="335" y1="115" x2="355" y2="115" stroke="#e11d48" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} />
        <line x1="355" y1="115" x2="355" y2="145" stroke="#e11d48" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} markerEnd="url(#arrow-red)" />
        <rect x="355" y="130" width="180" height="44" rx="6" fill="rgba(244,63,94,0.07)" stroke="#fb7185" strokeWidth="1" strokeDasharray="5 3" />
        <text x="445" y="148" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">ST: Downstream displaced</text>
        <text x="445" y="162" textAnchor="middle" fill="#f43f5e" fontSize="8.5" fontFamily="var(--font-mono)">Timetable displacement: 5 min</text>

        {/* Branch 3: Platform/loop occupancy */}
        <line x1="150" y1="180" x2="170" y2="180" stroke="#d97706" strokeWidth="2" strokeDasharray="6 3" style={{ animation: 'dash-flow 0.8s linear infinite' }} markerEnd="url(#arrow-amber)" />
        <rect x="170" y="158" width="205" height="44" rx="6" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="273" y="176" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">Platform/loop occupancy</text>
        <text x="273" y="190" textAnchor="middle" fill="#f59e0b" fontSize="8.5" fontFamily="var(--font-mono)">Other movements re-sequenced</text>
      </svg>
    </div>
  );
}
