import * as React from 'react';

import type { UpperFdiToothId } from '../types';
import { UPPER_ARCH_TOOTH_PATHS } from './upperArchPathData';
import { ToothPathGroup } from './ToothPathGroup';

const STROKE_DEFAULT = '#DADADA';
const STROKE_ACTIVE = '#223B77';

export interface UpperDentalArchSvgProps {
  selectedFdi: UpperFdiToothId | null;
  hoveredFdi: UpperFdiToothId | null;
  onToothClick: (id: UpperFdiToothId) => void;
  onToothHover: (id: UpperFdiToothId | null) => void;
}

export const UpperDentalArchSvg: React.FC<UpperDentalArchSvgProps> = ({
  selectedFdi,
  hoveredFdi,
  onToothClick,
  onToothHover,
}) => {
  const strokeFor = React.useCallback(
    (id: UpperFdiToothId) =>
      selectedFdi === id || hoveredFdi === id ? STROKE_ACTIVE : STROKE_DEFAULT,
    [hoveredFdi, selectedFdi],
  );

  return (
    <svg
      width="100%"
      height="auto"
      viewBox="0 0 484 405"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-label="Верхняя челюсть"
    >
      {UPPER_ARCH_TOOTH_PATHS.map(({ id, d }) => (
        <ToothPathGroup
          key={id}
          jaw="upper"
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
