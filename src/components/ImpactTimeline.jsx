import React from 'react';
import { PROPOSED_APPROACH } from '../data/mockRailwayData';

export function ImpactTimeline() {
  const { impactWindow } = PROPOSED_APPROACH;

  return (
    <div className="card-panel" style={{ padding: '14px 18px' }}>
      <div className="card-header" style={{ paddingBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-bright)" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', fontFamily: 'var(--font-mono)' }}>
            3-Phase Temporal Evaluation Horizon
          </span>
        </div>
        <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan-bright)' }}>
          ROLLING 60-MIN WINDOW
        </span>
      </div>

      <div className="timeline-strip" role="region" aria-label="3-Phase Impact Timeline">
        {/* Past / Behind Column */}
        <div className="timeline-column zone-past">
          <div className="timeline-col-header">
            <span>{impactWindow.pastBehind.title}</span>
            <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>UPSTREAM</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--cyan-bright)', fontWeight: 600 }}>
            {impactWindow.pastBehind.subtitle}
          </span>
          <div className="timeline-items-list">
            {impactWindow.pastBehind.items.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Current Incident Column */}
        <div className="timeline-column zone-current">
          <div className="timeline-col-header">
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--amber-bright)' }}></span>
              {impactWindow.current.title} (NOW)
            </span>
            <span style={{ fontSize: '0.62rem', color: 'var(--amber-bright)' }}>KM 122.4</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--amber-bright)', fontWeight: 600 }}>
            {impactWindow.current.subtitle}
          </span>
          <div className="timeline-items-list">
            {impactWindow.current.items.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <span style={{ color: 'var(--text-main)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Future / Ahead Column */}
        <div className="timeline-column zone-future">
          <div className="timeline-col-header">
            <span>{impactWindow.futureAhead.title}</span>
            <span style={{ fontSize: '0.62rem', color: 'var(--emerald-bright)' }}>DOWNSTREAM</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--emerald-bright)', fontWeight: 600 }}>
            {impactWindow.futureAhead.subtitle}
          </span>
          <div className="timeline-items-list">
            {impactWindow.futureAhead.items.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
