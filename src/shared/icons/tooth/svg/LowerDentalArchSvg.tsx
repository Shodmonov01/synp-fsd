import * as React from 'react';

import type { LowerFdiToothId } from '../types';
import { LOWER_ARCH_TOOTH_PATHS } from './lowerArchPathData';
import { ToothPathGroup } from './ToothPathGroup';

const STROKE_DEFAULT = '#DADADA';
const STROKE_ACTIVE = '#223B77';

export interface LowerDentalArchSvgProps {
  selectedFdi: LowerFdiToothId | null;
  hoveredFdi: LowerFdiToothId | null;
  onToothClick: (id: LowerFdiToothId) => void;
  onToothHover: (id: LowerFdiToothId | null) => void;
}

export const LowerDentalArchSvg: React.FC<LowerDentalArchSvgProps> = ({
  selectedFdi,
  hoveredFdi,
  onToothClick,
  onToothHover,
}) => {
  const strokeFor = React.useCallback(
    (id: LowerFdiToothId) =>
      selectedFdi === id || hoveredFdi === id ? STROKE_ACTIVE : STROKE_DEFAULT,
    [hoveredFdi, selectedFdi],
  );

  return (
    <svg
      width="100%"
      height="auto"
      viewBox="0 0 467 401"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      aria-label="Нижняя челюсть"
    >
      {LOWER_ARCH_TOOTH_PATHS.map(({ id, d }) => (
        <ToothPathGroup
          key={id}
          jaw="lower"
          fdi={id}
          pathD={d}
          strokeColor={strokeFor(id)}
          onClick={() => {
            onToothClick(id);
          }}
          onKeyActivate={() => {
            onToothClick(id);
          }}
          onMouseEnter={() => {
            onToothHover(id);
          }}
          onMouseLeave={() => {
            onToothHover(null);
          }}
        />
      ))}
    </svg>
  );
};
