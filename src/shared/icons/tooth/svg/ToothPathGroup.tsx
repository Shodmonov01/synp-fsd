import * as React from 'react';

/** Толщина невидимой обводки в единицах viewBox — зона клика вдоль контура */
const DEFAULT_HIT_STROKE_WIDTH = 22;

export interface ToothPathGroupProps {
  jaw: 'upper' | 'lower';
  fdi: number;
  pathD: string;
  strokeColor: string;
  hitStrokeWidth?: number;
  onClick: () => void;
  onKeyActivate: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export const ToothPathGroup: React.FC<ToothPathGroupProps> = ({
  jaw,
  fdi,
  pathD,
  strokeColor,
  hitStrokeWidth = DEFAULT_HIT_STROKE_WIDTH,
  onClick,
  onKeyActivate,
  onMouseEnter,
  onMouseLeave,
}) => {
  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onKeyActivate();
      }
    },
    [onKeyActivate],
  );

  return (
    <g
      id={`tooth-${jaw}-${fdi}`}
      data-fdi={String(fdi)}
      role="button"
      tabIndex={0}
      style={{ cursor: 'pointer' }}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <path
        d={pathD}
        stroke="transparent"
        strokeWidth={hitStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        pointerEvents="stroke"
        aria-hidden
      />
      <path
        d={pathD}
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        pointerEvents="none"
      />
    </g>
  );
};
