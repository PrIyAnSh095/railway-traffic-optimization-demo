import React, { useEffect, useRef } from 'react';

const TRAIN_ID_COLORS = {
  E:   { bg: 'var(--red-bg)',     text: 'var(--red-bright)',     border: 'var(--red-border)' },
  R:   { bg: 'var(--amber-bg)',   text: 'var(--amber-bright)',   border: 'var(--amber-border)' },
  T:   { bg: 'var(--cyan-bg)',    text: 'var(--cyan-bright)',    border: 'var(--cyan-border)' },
  ST:  { bg: 'var(--cyan-bg)',    text: 'var(--cyan-bright)',    border: 'var(--cyan-border)' },
  SYS: { bg: 'var(--emerald-bg)', text: 'var(--emerald-bright)', border: 'var(--emerald-border)' },
  SIM: { bg: 'rgba(168,85,247,0.08)', text: '#c084fc', border: 'rgba(168,85,247,0.3)' },
  NET: { bg: 'var(--bg-elevated)', text: 'var(--text-muted)',   border: 'var(--border-medium)' },
  A:   { bg: 'var(--red-bg)',     text: 'var(--red-bright)',     border: 'var(--red-border)' },
  B:   { bg: 'var(--emerald-bg)', text: 'var(--emerald-bright)', border: 'var(--emerald-border)' },
};

function getBadgeStyle(trainId) {
  return TRAIN_ID_COLORS[trainId] || TRAIN_ID_COLORS.NET;
}

/**
 * EventFeed
 * Structured vertical event timeline. Animates entries during simulation,
 * remains fully readable after completion.
 */
export function EventFeed({ events = [], currentStepIndex, simulationState, approach }) {
  const feedRef = useRef(null);

  const isRunning = simulationState === 'running';
  const isComplete = simulationState === 'complete';

  // How many entries to show based on simulation step
  const visibleCount = isComplete
    ? events.length
    : Math.min(currentStepIndex + 2, events.length);

  const visibleEvents = events.slice(0, visibleCount);

  // Auto-scroll to bottom when new entries appear
  useEffect(() => {
    if (feedRef.current && (isRunning || isComplete)) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [visibleCount, isRunning, isComplete]);

  return (
    <div className="event-feed-wrapper">
      <div className="event-feed-header">
        <span className="event-feed-title">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          Simulation Event Feed
        </span>
        <span className="event-feed-approach-badge">
          {approach === 'proposed' ? 'Our Approach' : 'Existing Approach'}
        </span>
      </div>

      {/* Column headers */}
      <div className="event-feed-cols-header" aria-hidden="true">
        <span>Time</span>
        <span>Train</span>
        <span>Event</span>
        <span>Immediate consequence</span>
        <span>Network consequence</span>
      </div>

      <div className="event-feed-body" ref={feedRef} role="log" aria-live="polite" aria-label="Simulation event log">
        {visibleEvents.length === 0 && (
          <div className="event-feed-empty">
            <span>Press Run Simulation to begin event feed</span>
          </div>
        )}
        {visibleEvents.map((entry, idx) => {
          const badge = getBadgeStyle(entry.trainId);
          const isLatest = idx === visibleEvents.length - 1 && isRunning;
          return (
            <div
              key={idx}
              className={`event-feed-row ${isLatest ? 'event-feed-row--latest' : ''}`}
              style={{ animationDelay: `${Math.min(idx * 60, 300)}ms` }}
            >
              <span className="event-time">{entry.time}</span>
              <span
                className="event-train-badge"
                style={{
                  background: badge.bg,
                  color: badge.text,
                  borderColor: badge.border,
                }}
              >
                {entry.trainId}
              </span>
              <span className="event-desc">{entry.event}</span>
              <span className="event-consequence">{entry.consequence}</span>
              <span className="event-network">{entry.networkConsequence}</span>
            </div>
          );
        })}
      </div>

      {isComplete && (
        <div className="event-feed-footer">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--emerald-bright)" strokeWidth="2.5" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Simulation complete — {events.length} events recorded
        </div>
      )}
    </div>
  );
}
