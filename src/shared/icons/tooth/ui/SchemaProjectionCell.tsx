import * as React from 'react';

import { Box } from '@chakra-ui/react';

import type { ToothSchemaProjection } from '../schemaView';
import type { FdiToothId } from '../types';

/** В координатах path; при узком viewBox даёт комфортную зону клика */
const HIT_STROKE = 10;
const STROKE_DEFAULT = '#DADADA';
const STROKE_ACTIVE = '#223B77';

export interface SchemaProjectionCellProps {
  toothId: FdiToothId;
  projection: ToothSchemaProjection;
  pathD: string | undefined;
  /** viewBox исходного экспорта; для плейсхолдера не используется */
  viewBox?: string;
  isActive: boolean;
  onActivate: (toothId: FdiToothId, projection: ToothSchemaProjection) => void;
  onHover: (toothId: FdiToothId | null, projection: ToothSchemaProjection | null) => void;
}

const DEFAULT_VIEWBOX = '0 0 64 64';

export const SchemaProjectionCell: React.FC<SchemaProjectionCellProps> = ({
  toothId,
  projection,
  pathD,
  viewBox = DEFAULT_VIEWBOX,
  isActive,
  onActivate,
  onHover,
}) => {
  const stroke = isActive ? STROKE_ACTIVE : STROKE_DEFAULT;

  const handleClick = React.useCallback(() => {
    onActivate(toothId, projection);
  }, [onActivate, projection, toothId]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate(toothId, projection);
      }
    },
    [onActivate, projection, toothId],
  );

  if (!pathD) {
    return (
      <Box
        as="button"
        type="button"
        minH="34px"
        w="100%"
        borderRadius="md"
        borderWidth="1px"
        borderColor="gray.200"
        bg="gray.50"
        display="flex"
        alignItems="center"
        justifyContent="center"
        fontSize="10px"
        color="gray.500"
        cursor="pointer"
        aria-label={`Зуб ${toothId}, проекция ${projection}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => {
          onHover(toothId, projection);
        }}
        onMouseLeave={() => {
          onHover(null, null);
        }}
        outline={isActive ? '2px solid' : undefined}
        outlineColor="blue.700"
        outlineOffset="1px"
      >
        {toothId}
      </Box>
    );
  }

  return (
    <Box
      role="button"
      tabIndex={0}
      w="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      cursor="pointer"
      aria-label={`Зуб ${toothId}, проекция ${projection}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        onHover(toothId, projection);
      }}
      onMouseLeave={() => {
        onHover(null, null);
      }}
      outline={isActive ? '2px solid' : undefined}
      outlineColor="blue.700"
      outlineOffset="2px"
      borderRadius="md"
    >
      <Box
        flexShrink={0}
        w="34px"
        h="34px"
        maxW="100%"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <svg
          width="100%"
          height="100%"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d={pathD}
            stroke="transparent"
            strokeWidth={HIT_STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            pointerEvents="stroke"
            aria-hidden
          />
          <path
            d={pathD}
            stroke={stroke}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            pointerEvents="none"
          />
        </svg>
      </Box>
    </Box>
  );
};
