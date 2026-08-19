import React from 'react';

const STATUS_COLORS = {
  conflict:  { color: 'var(--red-bright)',     bg: 'var(--red-bg)' },
  'at-risk': { color: 'var(--amber-bright)',   bg: 'var(--amber-bg)' },
  optimized: { color: 'var(--emerald-bright)', bg: 'var(--emerald-bg)' },
  normal:    { color: 'var(--cyan-bright)',    bg: 'var(--cyan-bg)' },
};

/**
 * OperationalImpactTable
 * Per-train operational cost table shown in the simulation command view.
 */
export function OperationalImpactTable({ perTrainCost = [], trains = [] }) {
  return (
    <div className="ops-table-wrapper">
      <div className="ops-table-header">
        <span className="ops-table-title">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="3" y1="15" x2="21" y2="15"/>
            <line x1="9" y1="3" x2="9" y2="21"/>
          </svg>
          Operational Impact — Per Train
        </span>
        <span className="ops-table-demo-label">Demo simulation values</span>
      </div>

      <div className="ops-table-scroll">
        <table className="ops-table" role="table">
          <thead>
            <tr>
              <th scope="col">Train</th>
              <th scope="col">Current Situation</th>
              <th scope="col">Decision Effect</th>
              <th scope="col">Delay</th>
              <th scope="col">Platform / Junction Consequence</th>
            </tr>
          </thead>
          <tbody>
            {perTrainCost.map((row) => {
              const train = trains.find((t) => t.id === row.trainId);
              const statusStyle = train ? STATUS_COLORS[train.status] || STATUS_COLORS.normal : STATUS_COLORS.normal;

              return (
                <tr key={row.trainId} className="ops-table-row">
                  <td>
                    <span
                      className="ops-train-badge"
                      style={{
                        color: statusStyle.color,
                        background: statusStyle.bg,
                      }}
                    >
                      {row.trainId}
                    </span>
                  </td>
                  <td className="ops-cell-situation">{row.situation}</td>
                  <td className="ops-cell-effect">{row.decisionEffect}</td>
                  <td>
                    <span
                      className="ops-delay-chip"
                      style={{
                        color: row.delayMinutes >= 5 ? 'var(--red-bright)'
                             : row.delayMinutes >= 3 ? 'var(--amber-bright)'
                             : 'var(--emerald-bright)',
                        background: row.delayMinutes >= 5 ? 'var(--red-bg)'
                                  : row.delayMinutes >= 3 ? 'var(--amber-bg)'
                                  : 'var(--emerald-bg)',
                      }}
                    >
                      +{row.delayMinutes} min
                    </span>
                  </td>
                  <td className="ops-cell-consequence">{row.platformConsequence}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
