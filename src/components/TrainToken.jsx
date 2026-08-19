import React from 'react';

export function TrainToken({ train, isSelected, onClick, activeApproach, simulationState }) {
  const { code, number, direction, status, delay, speed, x, y, role } = train;

  let bodyFill    = 'var(--bg-card)';
  let bodyStroke  = 'var(--cyan-primary)';
  let glowFilter  = '';
  let statusDotColor = 'var(--cyan-primary)';

  if (status === 'conflict') {
    bodyFill      = 'var(--red-bg)';
    bodyStroke    = 'var(--red-primary)';
    glowFilter    = 'drop-shadow(0px 0px 9px var(--red-border))';
    statusDotColor = 'var(--red-primary)';
  } else if (status === 'at-risk') {
    bodyFill      = 'var(--amber-bg)';
    bodyStroke    = 'var(--amber-primary)';
    glowFilter    = 'drop-shadow(0px 0px 7px var(--amber-border))';
    statusDotColor = 'var(--amber-primary)';
  } else if (status === 'optimized') {
    bodyFill      = 'var(--cyan-bg)';
    bodyStroke    = 'var(--cyan-primary)';
    glowFilter    = 'drop-shadow(0px 0px 9px var(--cyan-border))';
    statusDotColor = 'var(--cyan-primary)';
  } else if (status === 'normal') {
    bodyFill      = 'var(--bg-card)';
    bodyStroke    = 'var(--emerald-primary)';
    statusDotColor = 'var(--emerald-primary)';
  }

  const isPrimaryE = code === 'E';
  const isBackground = role === 'background';

  const width  = isPrimaryE ? 74 : isBackground ? 52 : 62;
  const height = isPrimaryE ? 28 : isBackground ? 22 : 26;
  const tokenX = x - width / 2;
  const tokenY = y - height / 2;

  // Delay badge text
  const badgeText = delay && delay !== '+0 min' ? delay : speed ? speed.split(' ')[0] : '';

  return (
    <g
      className="train-node"
      transform={`translate(${tokenX}, ${tokenY})`}
      onClick={() => onClick && onClick(train)}
      style={{ filter: glowFilter }}
      role="button"
      tabIndex={isBackground ? -1 : 0}
      aria-label={`Train ${code} (${number}), status: ${status}, delay: ${delay}, speed: ${speed}. Click to inspect.`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick && onClick(train);
        }
      }}
    >
      {/* Pulse ring for conflict / primary trains */}
      {(status === 'conflict' || (isPrimaryE && status !== 'normal')) && (
        <rect
          x="-5" y="-5"
          width={width + 10} height={height + 10}
          rx="8" ry="8"
          fill="none"
          stroke={status === 'conflict' ? 'var(--red-primary)' : 'var(--amber-primary)'}
          strokeWidth="1.5"
          opacity="0.55"
          style={{ animation: 'pulse-subtle 1.8s infinite ease-in-out' }}
        />
      )}

      {/* Train body */}
      <rect
        x="0" y="0"
        width={width} height={height}
        rx="5" ry="5"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth={isPrimaryE ? 2 : 1.5}
        className="train-body"
      />

      {/* Cab stripe */}
      <rect
        x={direction === 'east' ? width - 6 : 0}
        y="0" width="6" height={height}
        rx="3"
        fill={bodyStroke}
        opacity="0.85"
      />

      {/* Direction chevron */}
      <path
        d={
          direction === 'east'
            ? `M${width - 14} ${height * 0.28} L${width - 9} ${height / 2} L${width - 14} ${height * 0.72}`
            : `M14 ${height * 0.28} L9 ${height / 2} L14 ${height * 0.72}`
        }
        stroke="var(--text-main)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.9"
        className="train-chevron"
      />

      {/* Train code text */}
      <text
        x={direction === 'east' ? 22 : width - 22}
        y={height / 2 + 0.5}
        className="train-text"
        fill="var(--text-main)"
        fontSize={isPrimaryE ? '11' : '10'}
        fontWeight="800"
      >
        {code}
      </text>

      {/* Status dot */}
      <circle
        cx={direction === 'east' ? 9 : width - 9}
        cy={height / 2}
        r="3.5"
        fill={statusDotColor}
      />

      {/* Delay / speed badge */}
      {badgeText && !isBackground && (
        <g transform={`translate(${width / 2}, ${y > 220 ? -12 : height + 12})`}>
          <rect x="-30" y="-8" width="60" height="16" rx="3"
            fill="var(--bg-card)"
            stroke={bodyStroke}
            strokeWidth="0.9"
            opacity="0.96"
          />
          <text
            x="0" y="4"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="8"
            fontWeight="700"
            fill={
              status === 'conflict' ? 'var(--red-bright)'
              : status === 'at-risk' ? 'var(--amber-bright)'
              : status === 'optimized' ? 'var(--cyan-bright)'
              : 'var(--emerald-bright)'
            }
          >
            {badgeText}
          </text>
        </g>
      )}
    </g>
  );
}
