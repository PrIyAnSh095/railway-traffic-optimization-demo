import React, { useState } from 'react';
import { TRACKS } from '../data/mockRailwayData';
import { TrainToken } from './TrainToken';
import { Legend } from './Legend';

const TOOLTIP_DATA = {
  'platform-occ': {
    label: 'Platform Occupancy',
    tip: 'The physical platform track space used by a stopped or passing train. If occupied, following trains cannot enter.',
  },
  'route-res': {
    label: 'Route Reservation',
    tip: 'A pre-booked right-of-way for a train through a section of track. Conflicts arise when two trains hold reservations for the same segment.',
  },
  'crossover-block': {
    label: 'Crossover / Junction Block',
    tip: 'A shared physical switch or crossover that only one train can occupy at a time. Blockage here cascades to all dependent movements.',
  },
};

function Tooltip({ id, x, y, active, onHover }) {
  const data = TOOLTIP_DATA[id];
  if (!data) return null;
  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="tooltip-target"
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      tabIndex={0}
      role="note"
      aria-label={`${data.label}: ${data.tip}`}
    >
      <circle r="6" fill="rgba(34,211,238,0.15)" stroke="var(--cyan-primary)" strokeWidth="1" />
      <text x="0" y="4" textAnchor="middle" fill="var(--cyan-primary)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">?</text>
      {active === id && (
        <g transform="translate(10, -30)">
          <rect x="-2" y="-2" width="200" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--cyan-border)" strokeWidth="1" />
          <text x="5" y="10" fill="var(--cyan-bright)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">{data.label}</text>
          <foreignObject x="5" y="16" width="188" height="30">
            <div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: '8px', color: 'var(--text-muted)', lineHeight: '1.35', fontFamily: 'var(--font-sans)' }}>
              {data.tip}
            </div>
          </foreignObject>
        </g>
      )}
    </g>
  );
}

export function RailwayNetwork({
  trains,
  approach,
  simulationState,
  currentStepIndex,
  onSelectTrain,
  expanded = false,
}) {
  const [hoveredTrain, setHoveredTrain] = useState(null);
  const [activeTooltip, setActiveTooltip] = useState(null);

  const isExisting = approach === 'existing';
  const isRunningOrDone = simulationState === 'running' || simulationState === 'complete';
  const isProposedOptimized = approach === 'proposed' && simulationState === 'complete';
  const isProposedRunning = approach === 'proposed' && simulationState === 'running';
  const isExistingActive = isExisting && isRunningOrDone;

  // SVG height: taller when expanded (simulation command view)
  const svgHeight = expanded ? 520 : 400;

  // Track Y positions (updated in mockRailwayData to match)
  const trackYs = { 'track-1': 90, 'track-2': 175, 'track-3': 260, 'track-4': 345 };

  // Crossover 04 center position
  const crossoverX = 500;
  const crossoverY1 = 90;  // UP MAIN
  const crossoverY2 = 175; // DOWN MAIN

  return (
    <div className="network-panel" role="region" aria-label="Railway Corridor Schematic Visualization">
      <div className="panel-header">
        <div className="panel-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-primary)" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="3" width="20" height="18" rx="3"/>
            <line x1="2" y1="9" x2="22" y2="9"/>
            <line x1="2" y1="15" x2="22" y2="15"/>
            <line x1="8" y1="3" x2="8" y2="21"/>
            <line x1="16" y1="3" x2="16" y2="21"/>
          </svg>
          <span>Corridor Interlocking Schematic</span>
          <span className="panel-title-badge font-mono">SECTOR-4B · CROSSOVER-04</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            className={`status-chip ${
              isProposedOptimized ? 'chip-optimized'
              : isExistingActive ? 'chip-conflict'
              : 'chip-demo'
            }`}
          >
            {isProposedOptimized
              ? '● CLEAR — OPTIMISED'
              : isExistingActive
              ? '● CASCADE LOCK'
              : '● ACTIVE MONITORING'}
          </span>
        </div>
      </div>

      <div className={`schematic-viewport ${expanded ? 'schematic-viewport--expanded' : ''}`}>
        <svg
          viewBox={`0 0 1040 ${svgHeight}`}
          className="railway-svg"
          style={{ height: expanded ? `${svgHeight}px` : '400px' }}
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Interactive railway track diagram showing trains E, R, T, ST and Crossover 04"
        >
          <defs>
            {/* Grid pattern */}
            <pattern id="rn-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="rgba(34,211,238,0.06)" />
            </pattern>

            {/* Glow filters */}
            <filter id="glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
            <filter id="glow-red" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
            <filter id="glow-amber" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
            <filter id="glow-emerald" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>

            {/* Arrow markers */}
            <marker id="arrow-east" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="rgba(34,211,238,0.7)" />
            </marker>
            <marker id="arrow-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="rgba(244,63,94,0.8)" />
            </marker>

            {/* Gradient zone fills */}
            <linearGradient id="grad-behind" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(34,211,238,0.02)"/>
              <stop offset="100%" stopColor="rgba(34,211,238,0.10)"/>
            </linearGradient>
            <linearGradient id="grad-current" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(245,158,11,0.10)"/>
              <stop offset="50%" stopColor="rgba(245,158,11,0.18)"/>
              <stop offset="100%" stopColor="rgba(245,158,11,0.10)"/>
            </linearGradient>
            <linearGradient id="grad-future" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(16,185,129,0.10)"/>
              <stop offset="100%" stopColor="rgba(16,185,129,0.02)"/>
            </linearGradient>
          </defs>

          {/* Background grid */}
          <rect width="1040" height={svgHeight} fill="url(#rn-grid)" opacity="0.9"/>

          {/* KM axis */}
          <g opacity="0.6">
            {[100, 108, 116, 124, 132, 140, 148].map((km, idx) => {
              const kmX = 80 + idx * 130;
              return (
                <g key={km}>
                  <line x1={kmX} y1="30" x2={kmX} y2={svgHeight - 30} stroke="rgba(45,65,102,0.5)" strokeWidth="1" strokeDasharray="3 4"/>
                  <text x={kmX} y="22" fill="var(--text-dim)" fontSize="8.5" textAnchor="middle" fontFamily="var(--font-mono)">KM {km}</text>
                </g>
              );
            })}
          </g>

          {/* ─────────── PROPOSED MODE ZONE SHADING ─────────── */}
          {!isExisting && (
            <g className="analysis-zones" opacity="0.9">
              <rect x="80" y="40" width="360" height={svgHeight - 80} rx="6" fill="url(#grad-behind)" stroke="rgba(34,211,238,0.22)" strokeDasharray="5 3"/>
              <text x="96" y="58" fill="var(--cyan-bright)" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">
                ZONE 1: BEHIND — TRAIN R INFLOW
              </text>

              <rect x="450" y="40" width="140" height={svgHeight - 80} rx="6" fill="url(#grad-current)" stroke="rgba(245,158,11,0.38)"/>
              <text x="462" y="58" fill="var(--amber-bright)" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">
                INCIDENT — E
              </text>

              <rect x="600" y="40" width="415" height={svgHeight - 80} rx="6" fill="url(#grad-future)" stroke="rgba(16,185,129,0.22)" strokeDasharray="5 3"/>
              <text x="616" y="58" fill="var(--emerald-bright)" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">
                ZONE 2: AHEAD — T &amp; ST PATHS
              </text>
            </g>
          )}

          {/* ─────────── PLATFORM AREAS ─────────── */}
          {/* Platform at Station (KM ~126) — UP MAIN */}
          <g>
            <rect x="590" y="72" width="110" height="36" rx="3"
              fill={isExistingActive ? 'rgba(244,63,94,0.07)' : 'rgba(34,211,238,0.05)'}
              stroke={isExistingActive ? 'rgba(244,63,94,0.3)' : 'rgba(34,211,238,0.22)'}
              strokeDasharray="6 3"
            />
            <text x="645" y="84" textAnchor="middle" fill={isExistingActive ? 'var(--red-bright)' : 'var(--text-dim)'} fontSize="7.5" fontWeight="600" fontFamily="var(--font-mono)">
              PLATFORM 1
            </text>
            <text x="645" y="95" textAnchor="middle" fill="var(--text-dim)" fontSize="7" fontFamily="var(--font-mono)">
              KM 126 — UP MAIN
            </text>
          </g>

          {/* Platform — DOWN MAIN */}
          <g>
            <rect x="590" y="158" width="110" height="36" rx="3"
              fill={isExistingActive ? 'rgba(244,63,94,0.07)' : 'rgba(34,211,238,0.05)'}
              stroke={isExistingActive ? 'rgba(244,63,94,0.3)' : 'rgba(34,211,238,0.22)'}
              strokeDasharray="6 3"
            />
            <text x="645" y="170" textAnchor="middle" fill={isExistingActive ? 'var(--red-bright)' : 'var(--text-dim)'} fontSize="7.5" fontWeight="600" fontFamily="var(--font-mono)">
              PLATFORM 2
            </text>
            <text x="645" y="181" textAnchor="middle" fill="var(--text-dim)" fontSize="7" fontFamily="var(--font-mono)">
              KM 126 — DN MAIN
            </text>
          </g>

          {/* Loop platform */}
          <g>
            <rect x="590" y="245" width="110" height="30" rx="3"
              fill="rgba(34,211,238,0.04)"
              stroke="rgba(34,211,238,0.18)"
              strokeDasharray="5 3"
            />
            <text x="645" y="257" textAnchor="middle" fill="var(--text-dim)" fontSize="7.5" fontWeight="600" fontFamily="var(--font-mono)">LOOP BAY</text>
            <text x="645" y="268" textAnchor="middle" fill="var(--text-dim)" fontSize="7" fontFamily="var(--font-mono)">ST HOLDING</text>
          </g>

          {/* Tooltip trigger: Platform occupancy */}
          <Tooltip id="platform-occ" x={720} y={80} active={activeTooltip} onHover={setActiveTooltip} />
          <Tooltip id="route-res" x={720} y={170} active={activeTooltip} onHover={setActiveTooltip} />
          <Tooltip id="crossover-block" x={500} y={130} active={activeTooltip} onHover={setActiveTooltip} />

          {/* ─────────── CROSSOVER 04 JUNCTION BLOCK ─────────── */}
          {/* Crossover lines */}
          <path
            d={`M ${crossoverX - 30} ${crossoverY1} L ${crossoverX + 30} ${crossoverY2}`}
            stroke={isExistingActive ? '#e11d48' : isProposedOptimized ? '#0891b2' : '#2d4166'}
            strokeWidth={isExistingActive || isProposedOptimized ? 3.5 : 3}
            strokeLinecap="round"
            style={isRunningOrDone ? { animation: 'dash-flow 1.2s linear infinite' } : {}}
            strokeDasharray={isRunningOrDone ? '6 4' : 'none'}
          />
          <path
            d={`M ${crossoverX - 30} ${crossoverY2} L ${crossoverX + 30} ${crossoverY1}`}
            stroke={isExistingActive ? '#e11d48' : '#2d4166'}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* UP MAIN to LOOP LINE crossover */}
          <path
            d={`M ${crossoverX - 20} ${crossoverY1} L ${crossoverX + 60} ${trackYs['track-3']}`}
            stroke={isProposedOptimized ? '#0891b2' : '#2d4166'}
            strokeWidth={isProposedOptimized ? 3.5 : 2.5}
            strokeDasharray={isProposedOptimized ? '7 4' : 'none'}
            style={isProposedOptimized ? { animation: 'dash-flow 1.5s linear infinite' } : {}}
          />

          {/* Junction block label */}
          <g transform={`translate(${crossoverX - 68}, ${(crossoverY1 + crossoverY2) / 2 - 14})`}>
            <rect
              x="0" y="0" width="136" height="28" rx="4"
              fill={isExistingActive ? 'rgba(244,63,94,0.13)' : 'rgba(7,11,19,0.85)'}
              stroke={isExistingActive ? '#f43f5e' : '#2d4166'}
              strokeWidth="1.2"
            />
            <text x="68" y="11" textAnchor="middle" fill={isExistingActive ? '#fb7185' : 'var(--text-muted)'} fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)">
              CROSSOVER 04
            </text>
            <text x="68" y="22" textAnchor="middle" fill={isExistingActive ? '#f43f5e' : 'var(--text-dim)'} fontSize="6.5" fontFamily="var(--font-mono)">
              {isExistingActive ? '⚠ SHARED RESOURCE — BLOCKED' : 'SHARED RESOURCE · KM 122.4'}
            </text>
          </g>

          {/* ─────────── MAIN TRACKS ─────────── */}
          {TRACKS.map((track) => {
            const isMainConflict = isExistingActive && (track.id === 'track-1' || track.id === 'track-2');
            const isOptimisedFlow = isProposedOptimized;
            return (
              <g key={track.id} className="track-group">
                {/* Sleeper bed */}
                <line x1="80" y1={track.y} x2="980" y2={track.y} stroke="var(--track-bed)" strokeWidth="14" strokeLinecap="round"/>
                {/* Rail surface */}
                <line x1="80" y1={track.y} x2="980" y2={track.y} stroke="var(--track-rail)" strokeWidth="3" strokeLinecap="round"/>
                {/* Dynamic flow overlay */}
                <line
                  x1="80" y1={track.y} x2="980" y2={track.y}
                  stroke={
                    isMainConflict ? '#e11d48'
                    : isOptimisedFlow ? '#0891b2'
                    : 'var(--cyan-dim)'
                  }
                  strokeWidth="3.5"
                  strokeDasharray="10 14"
                  opacity={isMainConflict || isOptimisedFlow ? 0.95 : 0.65}
                  style={{ animation: 'dash-flow 2.2s linear infinite' }}
                />
                {/* Track label */}
                <g transform={`translate(12, ${track.y})`}>
                  <text y="-4" fill="var(--text-muted)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">{track.name}</text>
                  <text y="9" fill="var(--text-dim)" fontSize="7.5" fontFamily="var(--font-mono)">{track.speedLimit}</text>
                </g>
              </g>
            );
          })}

          {/* ─────────── SIGNALS ─────────── */}
          {/* SIG-41 before Crossover (UP MAIN) */}
          <g transform="translate(440, 68)">
            <rect x="-18" y="-18" width="36" height="36" rx="4" fill="var(--track-bed)" stroke="var(--border-medium)" strokeWidth="1"/>
            <circle cx="0" cy="0" r="7"
              fill={isExistingActive ? '#f43f5e' : isProposedRunning ? '#f59e0b' : '#10b981'}
              filter={`url(#glow-${isExistingActive ? 'red' : isProposedRunning ? 'amber' : 'emerald'})`}
            />
            <text x="0" y="24" textAnchor="middle" fill="var(--text-dim)" fontSize="7" fontFamily="var(--font-mono)">SIG-41</text>
          </g>

          {/* SIG-42 DOWN MAIN at crossover */}
          <g transform="translate(530, 155)">
            <rect x="-18" y="-18" width="36" height="36" rx="4" fill="var(--track-bed)" stroke="var(--border-medium)" strokeWidth="1"/>
            <circle cx="0" cy="0" r="7"
              fill={isExistingActive ? '#f43f5e' : '#10b981'}
              filter={`url(#glow-${isExistingActive ? 'red' : 'emerald'})`}
            />
            <text x="0" y="24" textAnchor="middle" fill="var(--text-dim)" fontSize="7" fontFamily="var(--font-mono)">SIG-42</text>
          </g>

          {/* SIG-43 LOOP LINE */}
          <g transform="translate(570, 240)">
            <rect x="-18" y="-18" width="36" height="36" rx="4" fill="var(--track-bed)" stroke="var(--border-medium)" strokeWidth="1"/>
            <circle cx="0" cy="0" r="7"
              fill={isExistingActive ? '#f59e0b' : '#10b981'}
              filter={`url(#glow-${isExistingActive ? 'amber' : 'emerald'})`}
            />
            <text x="0" y="24" textAnchor="middle" fill="var(--text-dim)" fontSize="7" fontFamily="var(--font-mono)">SIG-43</text>
          </g>

          {/* ─────────── DIRECTION ARROWS along main tracks ─────────── */}
          {[200, 360].map(x => (
            <path key={`arrow-up-${x}`} d={`M${x} ${trackYs['track-1']} L${x+20} ${trackYs['track-1']}`}
              stroke="rgba(34,211,238,0.3)" strokeWidth="2" markerEnd="url(#arrow-east)" opacity="0.5"
            />
          ))}
          {[700, 850].map(x => (
            <path key={`arrow-dn-${x}`} d={`M${x} ${trackYs['track-2']} L${x-20} ${trackYs['track-2']}`}
              stroke="rgba(34,211,238,0.3)" strokeWidth="2" opacity="0.5"
            />
          ))}

          {/* ─────────── INCIDENT CALLOUT (Train E) ─────────── */}
          <g transform="translate(500, 50)">
            <rect x="-72" y="-16" width="144" height="22" rx="4" fill="rgba(20,10,2,0.9)" stroke="#f59e0b" strokeWidth="1.2"/>
            <circle cx="-58" cy="-5" r="4" fill="#f59e0b" style={{ animation: 'pulse-subtle 1.5s infinite' }}/>
            <text x="-48" y="-2" fill="#fcd34d" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">
              TRAIN E: HOLD +2 MIN · CROSSOVER 04
            </text>
          </g>

          {/* ─────────── EXISTING APPROACH: CASCADE WAVES ─────────── */}
          {isExistingActive && (
            <g className="cascade-waves">
              {/* Backward wave to R */}
              <path
                d={`M 460 ${trackYs['track-1']} L 270 ${trackYs['track-1']}`}
                stroke="#f43f5e" strokeWidth="3" strokeDasharray="7 4"
                style={{ animation: 'dash-flow 0.9s linear infinite' }}
                markerEnd="url(#arrow-red)"
                opacity="0.85"
              />
              <text x="360" y={trackYs['track-1'] - 12} fill="#fb7185" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="var(--font-mono)">
                ← BACKWARD DELAY WAVE
              </text>

              {/* Forward wave to T */}
              <path
                d={`M 540 ${crossoverY1} L 710 ${crossoverY2}`}
                stroke="#f43f5e" strokeWidth="3" strokeDasharray="7 4"
                style={{ animation: 'dash-flow 0.9s linear infinite' }}
                opacity="0.85"
              />
              <text x="640" y={crossoverY1 - 8} fill="#fb7185" fontSize="9" fontWeight="700" textAnchor="middle" fontFamily="var(--font-mono)">
                FORWARD CASCADE →
              </text>

              {/* "JUNCTION BLOCKED" overlay */}
              <g transform={`translate(${crossoverX}, ${(crossoverY1 + crossoverY2) / 2})`} filter="url(#glow-red)">
                <circle r="16" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="1.5" style={{ animation: 'pulse-subtle 1.2s infinite' }}/>
                <text x="0" y="4" textAnchor="middle" fill="#fb7185" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">LOCK</text>
              </g>
            </g>
          )}

          {/* ─────────── PROPOSED APPROACH OVERLAYS ─────────── */}
          {(isProposedRunning || isProposedOptimized) && (
            <g className="proposed-overlays">
              {/* R: Safe holding point label */}
              <g transform={`translate(230, ${trackYs['track-1'] - 28})`}>
                <rect x="-72" y="-10" width="144" height="22" rx="3"
                  fill={isProposedOptimized ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.10)'}
                  stroke={isProposedOptimized ? '#10b981' : '#f59e0b'}
                  strokeWidth="1"
                />
                <text x="0" y="5" textAnchor="middle"
                  fill={isProposedOptimized ? '#34d399' : '#fcd34d'}
                  fontSize="8" fontWeight="700" fontFamily="var(--font-mono)"
                >
                  R: SAFE HOLDING POINT
                </text>
              </g>

              {/* Protected route for T/ST */}
              {isProposedOptimized && (
                <g transform={`translate(730, ${trackYs['track-2'] - 22})`}>
                  <rect x="-72" y="-10" width="144" height="22" rx="3"
                    fill="rgba(16,185,129,0.10)" stroke="#10b981" strokeWidth="1"
                  />
                  <text x="0" y="5" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">
                    T/ST ROUTES PROTECTED
                  </text>
                </g>
              )}

              {/* Future conflict zone marker (proposed view) */}
              {!isProposedOptimized && (
                <g transform={`translate(700, ${trackYs['track-2'] - 22})`}>
                  <rect x="-72" y="-10" width="144" height="22" rx="3"
                    fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2"
                  />
                  <text x="0" y="5" textAnchor="middle" fill="#fcd34d" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">
                    ⚠ FUTURE CONFLICT ZONE
                  </text>
                </g>
              )}
            </g>
          )}

          {/* ─────────── TRAIN TOKENS ─────────── */}
          {trains.map((train) => (
            <TrainToken
              key={train.id}
              train={train}
              activeApproach={approach}
              simulationState={simulationState}
              onClick={(t) => {
                onSelectTrain && onSelectTrain(t);
                setHoveredTrain(t);
              }}
            />
          ))}
        </svg>
      </div>

      <Legend />
    </div>
  );
}
