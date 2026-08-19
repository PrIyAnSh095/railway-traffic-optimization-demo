import React, { useEffect, useRef } from 'react';
import { TRAIN_INSPECTOR_DATA } from '../data/mockRailwayData';

const ROLE_LABEL = {
  primary_incident: 'Primary incident train',
  behind_follower:  'Behind — controllable buffer',
  ahead_cross:      'Ahead — crossing dependency',
  ahead_loop:       'Ahead — loop exit dependency',
  background:       'Background ambient service',
};

const STATUS_CONFIG = {
  conflict:  { label: 'CONFLICT',  color: 'var(--red-bright)',     bg: 'var(--red-bg)',     border: 'var(--red-border)' },
  'at-risk': { label: 'AT RISK',   color: 'var(--amber-bright)',   bg: 'var(--amber-bg)',   border: 'var(--amber-border)' },
  optimized: { label: 'OPTIMISED', color: 'var(--emerald-bright)', bg: 'var(--emerald-bg)', border: 'var(--emerald-border)' },
  normal:    { label: 'ON TIME',   color: 'var(--cyan-bright)',    bg: 'var(--cyan-bg)',    border: 'var(--cyan-border)' },
};

/**
 * TrainInspectorModal
 * Opens when a train token is clicked. Rich per-train operational breakdown.
 */
export function TrainInspectorModal({ train, onClose }) {
  const modalRef = useRef(null);

  // Focus trap
  useEffect(() => {
    if (train && modalRef.current) {
      modalRef.current.focus();
    }
  }, [train]);

  // ESC to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && train) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [train, onClose]);

  if (!train) return null;

  const statusConfig = STATUS_CONFIG[train.status] || STATUS_CONFIG.normal;
  const inspector = TRAIN_INSPECTOR_DATA[train.id] || {
    traditionalOutcome: 'No significant impact detected for this service.',
    proposedOutcome: 'No significant impact detected for this service.',
  };

  return (
    <div
      className="inspector-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`Train ${train.code} inspector`}
    >
      <div
        className="inspector-modal"
        ref={modalRef}
        tabIndex={-1}
      >
        {/* Header */}
        <div className="inspector-header">
          <div className="inspector-title-row">
            <div className="inspector-train-id" style={{ color: statusConfig.color }}>
              Train {train.code}
            </div>
            <span
              className="inspector-status-chip"
              style={{
                color: statusConfig.color,
                background: statusConfig.bg,
                borderColor: statusConfig.border,
              }}
            >
              {statusConfig.label}
            </span>
          </div>
          <div className="inspector-train-name">{train.name}</div>
          <button className="inspector-close" onClick={onClose} aria-label="Close inspector">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Metadata grid */}
        <div className="inspector-meta-grid">
          <div className="inspector-meta-item">
            <span className="inspector-meta-label">Type</span>
            <span className="inspector-meta-value">{train.type}</span>
          </div>
          <div className="inspector-meta-item">
            <span className="inspector-meta-label">Direction</span>
            <span className="inspector-meta-value">{train.direction === 'east' ? '→ Eastbound' : '← Westbound'}</span>
          </div>
          <div className="inspector-meta-item">
            <span className="inspector-meta-label">Current Location</span>
            <span className="inspector-meta-value">KM {train.km} — {train.trackId.replace('-', ' ').toUpperCase()}</span>
          </div>
          <div className="inspector-meta-item">
            <span className="inspector-meta-label">Speed</span>
            <span className="inspector-meta-value">{train.speed}</span>
          </div>
          <div className="inspector-meta-item">
            <span className="inspector-meta-label">Current Delay</span>
            <span className="inspector-meta-value" style={{ color: train.delay !== '+0 min' ? 'var(--amber-bright)' : 'var(--emerald-bright)' }}>
              {train.delay}
            </span>
          </div>
          <div className="inspector-meta-item">
            <span className="inspector-meta-label">Next Junction / Platform</span>
            <span className="inspector-meta-value">{train.nextJunction}</span>
          </div>
          <div className="inspector-meta-item inspector-meta-item--full">
            <span className="inspector-meta-label">Route Reservation</span>
            <span
              className="inspector-meta-value"
              style={{
                color: train.routeReservation?.startsWith('ACTIVE') ? 'var(--amber-bright)'
                     : train.routeReservation?.startsWith('RESERVED') ? 'var(--cyan-bright)'
                     : train.routeReservation?.startsWith('CLEAR') ? 'var(--emerald-bright)'
                     : 'var(--text-muted)',
              }}
            >
              {train.routeReservation}
            </span>
          </div>
          <div className="inspector-meta-item inspector-meta-item--full">
            <span className="inspector-meta-label">Dependency Role</span>
            <span className="inspector-meta-value">{ROLE_LABEL[train.role] || train.role}</span>
          </div>
        </div>

        {/* Outcome comparison */}
        <div className="inspector-outcomes">
          <div className="inspector-outcome inspector-outcome--existing">
            <div className="inspector-outcome-label">
              <span className="inspector-outcome-dot" style={{ background: 'var(--red-primary)' }} />
              Traditional Method Outcome
            </div>
            <p className="inspector-outcome-text">{inspector.traditionalOutcome}</p>
          </div>

          <div className="inspector-outcome inspector-outcome--proposed">
            <div className="inspector-outcome-label">
              <span className="inspector-outcome-dot" style={{ background: 'var(--emerald-primary)' }} />
              Proposed Method Outcome
            </div>
            <p className="inspector-outcome-text">{inspector.proposedOutcome}</p>
          </div>
        </div>

        {/* Demo label */}
        <div className="inspector-demo-note">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          Demo simulation values — not real railway operational data
        </div>
      </div>
    </div>
  );
}
