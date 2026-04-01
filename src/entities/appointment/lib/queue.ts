import type { Appointment, AppointmentStatus } from '../model/types';
import { APPOINTMENT_STATUS_ORDER } from '../model/mocks';
export function isForwardMove(from: AppointmentStatus, to: AppointmentStatus): boolean {
  return APPOINTMENT_STATUS_ORDER.indexOf(to) >= APPOINTMENT_STATUS_ORDER.indexOf(from);
}
export function appointmentsForDate(
  appointments: Appointment[],
  selectedDate: Date,
): Appointment[] {
  const key = selectedDate.toISOString().slice(0, 10);
  return appointments.filter((appointment) => appointment.date === key);
}
export function markedDatesFromAppointments(appointments: Appointment[]): Date[] {
  return Array.from(new Set(appointments.map((appointment) => appointment.date))).map(
    (date) => new Date(date),
  );
}
export function queueTitleDate(selectedDate: Date): string {
  return selectedDate.toLocaleDateString('en', { day: 'numeric', month: 'long' });
}
