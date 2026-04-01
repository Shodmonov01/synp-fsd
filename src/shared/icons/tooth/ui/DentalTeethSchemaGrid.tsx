import * as React from 'react';

import {
  SCHEMA_LOWER_LEFT,
  SCHEMA_LOWER_RIGHT,
  SCHEMA_UPPER_LEFT,
  SCHEMA_UPPER_RIGHT,
  TOOTH_SCHEMA_PROJECTION_ROWS,
  TOOTH_SCHEMA_PROJECTION_ROWS_LOWER,
  type ToothSchemaProjection,
} from '../schemaView';
import { SCHEMA_PROJECTION_PATH_D } from '../svg/schemaProjectionPathData';
import { SCHEMA_PROJECTION_VIEWBOX } from '../svg/schemaProjectionViewBox';
import type { FdiToothId } from '../types';
import { SchemaProjectionCell } from './SchemaProjectionCell';

import { Box, Divider, Grid, GridItem, Text, VStack } from '@chakra-ui/react';

export interface DentalTeethSchemaGridProps {
  selectedTooth: FdiToothId | null;
  selectedProjection: ToothSchemaProjection | null;
  hoveredTooth: FdiToothId | null;
  hoveredProjection: ToothSchemaProjection | null;
  onCellActivate: (toothId: FdiToothId, projection: ToothSchemaProjection) => void;
  onCellHover: (
    toothId: FdiToothId | null,
    projection: ToothSchemaProjection | null,
  ) => void;
}

const UPPER_ROW_TEETH: readonly FdiToothId[] = [
  ...SCHEMA_UPPER_RIGHT,
  ...SCHEMA_UPPER_LEFT,
];

const LOWER_ROW_TEETH: readonly FdiToothId[] = [
  ...SCHEMA_LOWER_RIGHT,
  ...SCHEMA_LOWER_LEFT,
];

const UPPER_RIGHT = UPPER_ROW_TEETH.slice(0, 8);
const UPPER_LEFT = UPPER_ROW_TEETH.slice(8, 16);
const LOWER_RIGHT = LOWER_ROW_TEETH.slice(0, 8);
const LOWER_LEFT = LOWER_ROW_TEETH.slice(8, 16);

/** 1 label | 8 зубов | разделитель | 8 зубов | 1 label */
const GRID_TEMPLATE_COLUMNS =
  '56px repeat(8, minmax(28px, 36px)) 2px repeat(8, minmax(28px, 36px)) 56px';

const QUADRANT_DIVIDER_COL = 10;
const ROW_COUNT = 4;


export const DentalTeethSchemaGrid: React.FC<DentalTeethSchemaGridProps> = ({
  selectedTooth,
  selectedProjection,
  hoveredTooth,
  hoveredProjection,
  onCellActivate,
  onCellHover,
}) => {
  const cellActive = React.useCallback(
    (toothId: FdiToothId, projection: ToothSchemaProjection) =>
      (selectedTooth === toothId && selectedProjection === projection) ||
      (hoveredTooth === toothId && hoveredProjection === projection),
    [hoveredProjection, hoveredTooth, selectedProjection, selectedTooth],
  );

  const renderCell = React.useCallback(
    (toothId: FdiToothId, projection: ToothSchemaProjection, gridRow: number, gridCol: number) => (
      <GridItem key={`${toothId}-${projection}-r${gridRow}`} gridColumn={gridCol} gridRow={gridRow} minW={0}>
        <SchemaProjectionCell
          toothId={toothId}
          projection={projection}
          pathD={SCHEMA_PROJECTION_PATH_D[toothId]?.[projection]}
          viewBox={SCHEMA_PROJECTION_VIEWBOX[toothId]?.[projection]}
          isActive={cellActive(toothId, projection)}
          onActivate={onCellActivate}
          onHover={onCellHover}
        />
      </GridItem>
    ),
    [cellActive, onCellActivate, onCellHover],
  );

  return (
    <VStack align='stretch' spacing={0} w='100%' overflowX='auto' px={{ base: 2, md: 4 }} py={4}>
      <Grid
        templateColumns={GRID_TEMPLATE_COLUMNS}
        templateRows={`repeat(${ROW_COUNT}, auto)`}
        columnGap={1}
        rowGap={3}
        w='100%'
        maxW='max-content'
        mx='auto'
      >
        <GridItem
          gridColumn={QUADRANT_DIVIDER_COL}
          gridRow={`1 / ${ROW_COUNT + 1}`}
          borderLeft='1px solid'
          borderColor='gray.200'
          minW='1px'
          w='1px'
          justifySelf='center'
          aria-hidden
        />

        <GridItem gridColumn={1} gridRow={1} />
        {UPPER_RIGHT.map((id, i) => (
          <GridItem key={`uf-${id}`} gridColumn={2 + i} gridRow={1} display='flex' justifyContent='center'>
            <Text fontSize='10px' color='gray.500' fontWeight='500' textAlign='center'>
              {id}
            </Text>
          </GridItem>
        ))}
        {UPPER_LEFT.map((id, i) => (
          <GridItem key={`uf-${id}-l`} gridColumn={11 + i} gridRow={1} display='flex' justifyContent='center'>
            <Text fontSize='10px' color='gray.500' fontWeight='500' textAlign='center'>
              {id}
            </Text>
          </GridItem>
        ))}
        <GridItem gridColumn={19} gridRow={1} />

        {TOOTH_SCHEMA_PROJECTION_ROWS.map((row, rowIdx) => {
          const gridRow = rowIdx + 2;
          return (
            <React.Fragment key={`u-${row.id}`}>
              <GridItem gridColumn={1} gridRow={gridRow} display='flex' alignItems='center'>
                <Text fontSize='10px' color='gray.600' whiteSpace='nowrap'>
                  {row.label}
                </Text>
              </GridItem>
              {UPPER_RIGHT.map((toothId, i) => renderCell(toothId, row.id, gridRow, 2 + i))}
              {UPPER_LEFT.map((toothId, i) => renderCell(toothId, row.id, gridRow, 11 + i))}
              <GridItem gridColumn={19} gridRow={gridRow} display='flex' alignItems='center' justifyContent='flex-end'>
                <Text fontSize='10px' color='gray.600' whiteSpace='nowrap'>
                  {row.label}
                </Text>
              </GridItem>
            </React.Fragment>
          );
        })}
      </Grid>

      <Box py={3}>
        <Divider borderColor='gray.200' />
      </Box>

      <Grid
        templateColumns={GRID_TEMPLATE_COLUMNS}
        templateRows={`repeat(${ROW_COUNT}, auto)`}
        columnGap={1}
        rowGap={3}
        w='100%'
        maxW='max-content'
        mx='auto'
      >
        <GridItem
          gridColumn={QUADRANT_DIVIDER_COL}
          gridRow={`1 / ${ROW_COUNT + 1}`}
          borderLeft='1px solid'
          borderColor='gray.200'
          minW='1px'
          w='1px'
          justifySelf='center'
          aria-hidden
        />

        {TOOTH_SCHEMA_PROJECTION_ROWS_LOWER.map((row, rowIdx) => {
          const gridRow = rowIdx + 1;
          return (
            <React.Fragment key={`l-${row.id}`}>
              <GridItem gridColumn={1} gridRow={gridRow} display='flex' alignItems='center'>
                <Text fontSize='10px' color='gray.600' whiteSpace='nowrap'>
                  {row.label}
                </Text>
              </GridItem>
              {LOWER_RIGHT.map((toothId, i) => renderCell(toothId, row.id, gridRow, 2 + i))}
              {LOWER_LEFT.map((toothId, i) => renderCell(toothId, row.id, gridRow, 11 + i))}
              <GridItem gridColumn={19} gridRow={gridRow} display='flex' alignItems='center' justifyContent='flex-end'>
                <Text fontSize='10px' color='gray.600' whiteSpace='nowrap'>
                  {row.label}
                </Text>
              </GridItem>
            </React.Fragment>
          );
        })}

        <GridItem gridColumn={1} gridRow={ROW_COUNT} />
        {LOWER_RIGHT.map((id, i) => (
          <GridItem key={`lf-${id}`} gridColumn={2 + i} gridRow={ROW_COUNT} display='flex' justifyContent='center'>
            <Text fontSize='10px' color='gray.500' fontWeight='500' textAlign='center'>
              {id}
            </Text>
          </GridItem>
        ))}
        {LOWER_LEFT.map((id, i) => (
          <GridItem key={`lf-${id}-r`} gridColumn={11 + i} gridRow={ROW_COUNT} display='flex' justifyContent='center'>
            <Text fontSize='10px' color='gray.500' fontWeight='500' textAlign='center'>
              {id}
            </Text>
          </GridItem>
        ))}
        <GridItem gridColumn={19} gridRow={ROW_COUNT} />
      </Grid>
    </VStack>
  );
};
