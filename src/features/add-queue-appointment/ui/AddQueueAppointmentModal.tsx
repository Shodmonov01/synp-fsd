import { useEffect, useState } from 'react';

import type { AddQueueAppointmentPayload } from '../model/types';

import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Stack,
} from '@chakra-ui/react';

export interface AddQueueAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: AddQueueAppointmentPayload) => void;
}

const INITIAL_STATE: AddQueueAppointmentPayload = {
  direction: 'Терапия',
  doctor: 'Омонов С.Р.',
  service: 'Консультация',
  date: new Date().toISOString().slice(0, 10),
  type: 'current',
};

export function AddQueueAppointmentModal({
  isOpen,
  onClose,
  onSubmit,
}: AddQueueAppointmentModalProps) {
  const [form, setForm] = useState<AddQueueAppointmentPayload>(INITIAL_STATE);

  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_STATE);
    }
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay bg='blackAlpha.500' />
      <ModalContent borderRadius='24px'>
        <ModalHeader>Новая запись в очередь</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Stack spacing={4}>
            <FormControl>
              <FormLabel>Направление</FormLabel>
              <Select
                value={form.direction}
                onChange={(event) =>
                  setForm((current) => ({ ...current, direction: event.target.value }))
                }
              >
                <option value='Терапия'>Терапия</option>
                <option value='Кардиология'>Кардиология</option>
                <option value='Неврология'>Неврология</option>
                <option value='Хирургия'>Хирургия</option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Доктор</FormLabel>
              <Select
                value={form.doctor}
                onChange={(event) =>
                  setForm((current) => ({ ...current, doctor: event.target.value }))
                }
              >
                <option value='Омонов С.Р.'>Омонов С.Р.</option>
                <option value='Рахимов Д.Н.'>Рахимов Д.Н.</option>
                <option value='Азимова С.Р.'>Азимова С.Р.</option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Услуга</FormLabel>
              <Input
                value={form.service}
                onChange={(event) =>
                  setForm((current) => ({ ...current, service: event.target.value }))
                }
              />
            </FormControl>
            <FormControl>
              <FormLabel>Дата</FormLabel>
              <Input
                type='date'
                value={form.date}
                onChange={(event) =>
                  setForm((current) => ({ ...current, date: event.target.value }))
                }
              />
            </FormControl>
          </Stack>
        </ModalBody>
        <ModalFooter gap={3}>
          <Button variant='ghost' onClick={onClose}>
            Отмена
          </Button>
          <Button colorScheme='blue' onClick={() => onSubmit(form)}>
            Добавить
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
