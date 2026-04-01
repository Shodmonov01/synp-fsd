import type * as React from 'react';
import { useMemo, useState } from 'react';
import type { Appointment } from '../../../entities/appointment/model/types';
import {
  appointmentsForDate,
  markedDatesFromAppointments,
} from '../../../entities/appointment/lib/queue';
import { QUEUE_COLUMNS } from '../../../entities/appointment/model/mocks';

export function useQueueBoard(
  appointments: Appointment[],
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>,
) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const filteredAppointments = useMemo(
    () => appointmentsForDate(appointments, selectedDate),
    [appointments, selectedDate],
  );
  const markedDates = useMemo(
    () => markedDatesFromAppointments(appointments),
    [appointments],
  );
  const activeAppointment = useMemo(
    () => appointments.find((appointment) => appointment.id === activeId) ?? null,
    [appointments, activeId],
  );
  return {
    appointments,
    setAppointments,
    activeId,
    setActiveId,
    selectedDate,
    setSelectedDate,
    filteredAppointments,
    markedDates,
    activeAppointment,
    columnIds: QUEUE_COLUMNS.map((column) => column.id),
  };
}
