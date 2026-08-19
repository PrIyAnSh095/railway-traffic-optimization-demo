import React from 'react';
import { NETWORK_METADATA } from '../data/mockRailwayData';
import { ThemeToggle } from './ThemeToggle';

export function AppHeader({ simulationState, approach }) {
  const isConflict = simulationState === 'idle' || simulationState === 'running';

  return (
    <header className="app-header" role="banner">
      <div className="header-left">
        <div className="brand-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-primary)" strokeWidth="2">
            <rect x="2" y="3" width="20" height="18" rx="3"/>
            <line x1="2" y1="9" x2="22" y2="9"/>
            <line x1="8" y1="3" x2="8" y2="21"/>
            <circle cx="17" cy="6" r="2" fill="var(--cyan-primary)"/>
          </svg>
        </div>
        <div className="header-title-group">
          <h1 className="header-title">
            Railway Traffic Optimisation
            <span className="header-title-tag">DEMO</span>
          </h1>
          <p className="header-subtitle">{NETWORK_METADATA.sectionName} — {NETWORK_METADATA.controlZone}</p>
        </div>
      </div>

      <div className="header-center">
        <span className="status-chip chip-demo" aria-label="Demo simulation">
          <span className="chip-dot" aria-hidden="true"/>
          DEMO SIMULATION
        </span>
        <span className="status-chip chip-time" aria-label={`Simulation time: ${NETWORK_METADATA.time}`}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          {NETWORK_METADATA.time}
        </span>
        {isConflict && (
          <span className="status-chip chip-conflict" aria-label="Active conflict detected" aria-live="polite">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            CONFLICT ACTIVE
          </span>
        )}
        {simulationState === 'complete' && approach === 'proposed' && (
          <span className="status-chip chip-optimized" aria-live="polite">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            OPTIMISED
          </span>
        )}
      </div>

      <div className="header-right">
        <div className="disclaimer-banner" role="note" aria-label="Data disclaimer">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          Demo simulation values — not real railway data
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
