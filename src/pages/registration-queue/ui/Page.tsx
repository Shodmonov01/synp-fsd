import * as React from 'react';

import { AddQueueAppointmentModal } from '../../../features/add-queue-appointment/ui/AddQueueAppointmentModal';
import { MOCK_APPOINTMENTS } from '../../../entities/appointment/model/mocks';
import type { Appointment } from '../../../entities/appointment/model/types';
import { AppTabs, SectionCard, type AppTabItem } from '../../../shared/ui';
import { QueueBoardWidget } from '../../../widgets/registration-queue-board/ui/QueueBoardWidget';

import { useDisclosure } from '@chakra-ui/react';
import { DentalChartSvg } from '@/shared/icons/tooth';

function nextTimeSlot(length: number) {
  const hour = 12 + Math.floor(length / 2);
  const minutes = length % 2 === 0 ? '00' : '30';
  return `${String(hour).padStart(2, '0')}:${minutes}`;
}

export function QueuePage() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [appointments, setAppointments] = React.useState<Appointment[]>(MOCK_APPOINTMENTS);

  const queueTabs = React.useMemo<AppTabItem[]>(
    () => [
      {
        id: 'queue-board',
        label: 'Очередь',
        panel: (
          <QueueBoardWidget
            appointments={appointments}
            setAppointments={setAppointments}
            onAddAppointment={onOpen}
          />
        ),
      },
      {
        id: 'dental-chart-svg',
        label: 'Схема зубов',
        panel: (
          <SectionCard bodyProps={{ p: 0 }}>
            <DentalChartSvg />
          </SectionCard>
        ),
      },
    ],
    [appointments, onOpen, setAppointments],
  );

  return (
    <>
      <AppTabs items={queueTabs} />

      <AddQueueAppointmentModal
        isOpen={isOpen}
        onClose={onClose}
        onSubmit={(payload) => {
          setAppointments((current) => [
            ...current,
            {
              id: `appointment-${current.length + 1}`,
              patientName: 'Новый пациент',
              doctor: payload.doctor,
              cabinet: payload.doctor === 'Рахимов Д.Н.' ? 'Cabinet 15' : 'Cabinet 12',
              time: nextTimeSlot(current.length),
              date: payload.date,
              note: payload.type === 'current' ? 'Добавлено из модального окна' : undefined,
              status: 'waiting',
              direction: payload.direction,
              service: payload.service,
            },
          ]);
          onClose();
        }}
      /> 
    </>
  );
}
