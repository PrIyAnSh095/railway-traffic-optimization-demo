import React from 'react';
import { INCIDENT_DATA } from '../data/mockRailwayData';

export function IncidentPanel() {
  return (
    <div className="card-panel" role="region" aria-labelledby="incident-panel-title">
      <div className="card-header">
        <h2 id="incident-panel-title" className="card-title">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--amber-bright)" strokeWidth="2.2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          Active Operational Incident
        </h2>
        <span className="status-chip" style={{ background: 'var(--amber-bg)', color: 'var(--amber-bright)', border: '1px solid var(--amber-border)' }}>
          DISPATCH ALERT
        </span>
      </div>

      <div className="incident-box">
        <div className="incident-top">
          <div className="incident-train-code">
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--amber-bright)' }}></span>
            <span>TRAIN {INCIDENT_DATA.trainId}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({INCIDENT_DATA.trainName.split(' ')[0]})</span>
          </div>
          <span className="incident-badge">{INCIDENT_DATA.delayAdded}</span>
        </div>

        <p className="incident-desc">
          <strong>{INCIDENT_DATA.type}:</strong> {INCIDENT_DATA.description}
        </p>

        <div className="incident-details">
          <div>
            <span style={{ color: 'var(--text-dim)' }}>LOCATION: </span>
            <span>KM 122.4 (Junction 4A)</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-dim)' }}>DETECTED: </span>
            <span>{INCIDENT_DATA.timeDetected}</span>
          </div>
          <div style={{ gridColumn: '1 / -1', color: 'var(--amber-bright)', opacity: 0.9 }}>
            <span>IMPACT: {INCIDENT_DATA.immediateRisk}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
