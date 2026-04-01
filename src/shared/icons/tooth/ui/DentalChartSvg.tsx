import * as React from 'react';

import { DentalTeethSchemaGrid } from './DentalTeethSchemaGrid';
import { LowerDentalArchSvg } from '../svg/LowerDentalArchSvg';
import { UpperDentalArchSvg } from '../svg/UpperDentalArchSvg';
import {
  DENTAL_VISUALIZATION_OPTIONS,
  type DentalVisualizationKind,
  type ToothSchemaProjection,
} from '../schemaView';
import {
  LOWER_FDI_TEETH,
  UPPER_FDI_TEETH,
  type FdiToothId,
  type JawKind,
  type LowerFdiToothId,
  type UpperFdiToothId,
} from '../types';
import { ToothDetailModal } from './ToothDetailModal';

import { ChevronDownIcon } from '@chakra-ui/icons';
import {
  Box,
  Button,
  Flex,
  HStack,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  VStack,
} from '@chakra-ui/react';

export interface DentalChartSvgProps {
  onToothSelect?: (toothId: FdiToothId, meta?: { projection: ToothSchemaProjection }) => void;
}

function isUpperFdi(id: FdiToothId): id is UpperFdiToothId {
  return (UPPER_FDI_TEETH as readonly number[]).includes(id);
}

function isLowerFdi(id: FdiToothId): id is LowerFdiToothId {
  return (LOWER_FDI_TEETH as readonly number[]).includes(id);
}

export const DentalChartSvg: React.FC<DentalChartSvgProps> = ({ onToothSelect }) => {
  const [visualization, setVisualization] =
    React.useState<DentalVisualizationKind>('schema');
  const [jaw, setJaw] = React.useState<JawKind>('upper');
  const [selectedTooth, setSelectedTooth] = React.useState<FdiToothId | null>(null);
  const [selectedProjection, setSelectedProjection] =
    React.useState<ToothSchemaProjection | null>(null);
  const [hoveredTooth, setHoveredTooth] = React.useState<FdiToothId | null>(null);
  const [hoveredProjection, setHoveredProjection] =
    React.useState<ToothSchemaProjection | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const vizLabel = React.useMemo(
    () => DENTAL_VISUALIZATION_OPTIONS.find((o) => o.id === visualization)?.label ?? '',
    [visualization],
  );

  React.useEffect(() => {
    setHoveredTooth(null);
    setHoveredProjection(null);
  }, [jaw]);

  React.useEffect(() => {
    if (visualization === 'mouth') {
      setSelectedProjection(null);
      setHoveredProjection(null);
    }
  }, [visualization]);

  const handleMouthToothClick = React.useCallback(
    (toothId: FdiToothId) => {
      setSelectedTooth(toothId);
      setSelectedProjection(null);
      setIsModalOpen(true);
      onToothSelect?.(toothId);
    },
    [onToothSelect],
  );

  const handleSchemaCellActivate = React.useCallback(
    (toothId: FdiToothId, projection: ToothSchemaProjection) => {
      setSelectedTooth(toothId);
      setSelectedProjection(projection);
      setIsModalOpen(true);
      onToothSelect?.(toothId, { projection });
    },
    [onToothSelect],
  );

  const handleSchemaCellHover = React.useCallback(
    (toothId: FdiToothId | null, projection: ToothSchemaProjection | null) => {
      setHoveredTooth(toothId);
      setHoveredProjection(projection);
    },
    [],
  );

  const handleCloseModal = React.useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleUpperClick = React.useCallback(
    (id: UpperFdiToothId) => {
      handleMouthToothClick(id);
    },
    [handleMouthToothClick],
  );

  const handleLowerClick = React.useCallback(
    (id: LowerFdiToothId) => {
      handleMouthToothClick(id);
    },
    [handleMouthToothClick],
  );

  const handleUpperHover = React.useCallback((id: UpperFdiToothId | null) => {
    setHoveredTooth(id);
    setHoveredProjection(null);
  }, []);

  const handleLowerHover = React.useCallback((id: LowerFdiToothId | null) => {
    setHoveredTooth(id);
    setHoveredProjection(null);
  }, []);

  const selectedUpper = React.useMemo(
    () => (selectedTooth !== null && isUpperFdi(selectedTooth) ? selectedTooth : null),
    [selectedTooth],
  );
  const hoveredUpper = React.useMemo(
    () => (hoveredTooth !== null && isUpperFdi(hoveredTooth) ? hoveredTooth : null),
    [hoveredTooth],
  );
  const selectedLower = React.useMemo(
    () => (selectedTooth !== null && isLowerFdi(selectedTooth) ? selectedTooth : null),
    [selectedTooth],
  );
  const hoveredLower = React.useMemo(
    () => (hoveredTooth !== null && isLowerFdi(hoveredTooth) ? hoveredTooth : null),
    [hoveredTooth],
  );

  return (
    <>
      <VStack align='stretch' spacing={4} p={{ base: 4, md: 6 }}>
        <Flex
          flexWrap='wrap'
          align='center'
          justify='space-between'
          gap={3}
          rowGap={4}
        >
          <Text fontWeight='600' fontSize='md' color='blue.900'>
            Зубная карта
          </Text>

          {visualization === 'mouth' ? (
            <HStack spacing={2} flexWrap='wrap'>
              <Button
                size='sm'
                borderRadius='full'
                variant={jaw === 'upper' ? 'solid' : 'outline'}
                bg={jaw === 'upper' ? 'gray.200' : undefined}
                color='gray.800'
                borderColor='blue.900'
                onClick={() => setJaw('upper')}
              >
                Верхняя ↑
              </Button>
              <Button
                size='sm'
                borderRadius='full'
                variant={jaw === 'lower' ? 'solid' : 'outline'}
                bg={jaw === 'lower' ? 'gray.200' : undefined}
                color='gray.800'
                borderColor='blue.900'
                onClick={() => setJaw('lower')}
              >
                Нижняя ↓
              </Button>
            </HStack>
          ) : (
            <Box minW={{ base: '100%', md: '200px' }} />
          )}

          <HStack spacing={2}>
            <Text fontSize='xs' fontWeight='500' color='gray.900'>
              Вид
            </Text>
            <Menu>
              <MenuButton
                as={Button}
                size='sm'
                borderRadius='full'
                variant='outline'
                borderColor='gray.300'
                rightIcon={<ChevronDownIcon />}
                px={4}
                fontWeight='500'
              >
                {vizLabel}
              </MenuButton>
              <MenuList fontSize='sm'>
                {DENTAL_VISUALIZATION_OPTIONS.map((opt) => (
                  <MenuItem
                    key={opt.id}
                    onClick={() => {
                      setVisualization(opt.id);
                    }}
                  >
                    {opt.label}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          </HStack>
        </Flex>

        <Box
          w='100%'
          maxW={visualization === 'schema' ? '100%' : '520px'}
          mx='auto'
          borderRadius='xl'
          bg='white'
          borderWidth={visualization === 'schema' ? '1px' : '0'}
          borderColor='gray.100'
          overflow='hidden'
        >
          {visualization === 'mouth' ? (
            jaw === 'upper' ? (
              <UpperDentalArchSvg
                selectedFdi={selectedUpper}
                hoveredFdi={hoveredUpper}
                onToothClick={handleUpperClick}
                onToothHover={handleUpperHover}
              />
            ) : (
              <LowerDentalArchSvg
                selectedFdi={selectedLower}
                hoveredFdi={hoveredLower}
                onToothClick={handleLowerClick}
                onToothHover={handleLowerHover}
              />
            )
          ) : (
            <DentalTeethSchemaGrid
              selectedTooth={selectedTooth}
              selectedProjection={selectedProjection}
              hoveredTooth={hoveredTooth}
              hoveredProjection={hoveredProjection}
              onCellActivate={handleSchemaCellActivate}
              onCellHover={handleSchemaCellHover}
            />
          )}
        </Box>
      </VStack>

      <ToothDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        toothId={selectedTooth}
        schemaProjection={visualization === 'schema' ? selectedProjection : null}
      />
    </>
  );
};
