import * as React from 'react';

import {
  getToothSchemaProjectionLabel,
  type ToothSchemaProjection,
} from '../schemaView';
import type { FdiToothId } from '../types';

import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from '@chakra-ui/react';

export interface ToothDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  toothId: FdiToothId | null;
  /** Для вида «Схема зубов»: какая проекция (спереди / сверху / сзади) */
  schemaProjection?: ToothSchemaProjection | null;
}

export const ToothDetailModal: React.FC<ToothDetailModalProps> = ({
  isOpen,
  onClose,
  toothId,
  schemaProjection = null,
}) => {
  const projectionLine =
    schemaProjection !== null ? getToothSchemaProjectionLabel(schemaProjection) : null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay bg='blackAlpha.500' />
      <ModalContent>
        <ModalHeader>{toothId !== null ? `Зуб ${toothId}` : 'Зуб'}</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <Text color='gray.600' fontSize='sm'>
            Номер по FDI: {toothId ?? '—'}.
            {projectionLine !== null ? (
              <>
                {' '}
                Проекция: {projectionLine}.
              </>
            ) : null}{' '}
            Здесь можно вывести статус, планы лечения и историю визитов после подключения API.
          </Text>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
