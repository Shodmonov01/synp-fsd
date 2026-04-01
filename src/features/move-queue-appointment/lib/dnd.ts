import type { Appointment, AppointmentStatus } from '../../../entities/appointment/model/types';
import { isForwardMove } from '../../../entities/appointment/lib/queue';
export function resolveTargetStatus(
  appointments: Appointment[],
  activeId: string,
  overId: string,
  columnIds: AppointmentStatus[],
): AppointmentStatus | null {
  const overIsColumn = columnIds.includes(overId as AppointmentStatus);
  if (overIsColumn) {
    return overId as AppointmentStatus;
  }
  return appointments.find((appointment) => appointment.id === overId)?.status ?? null;
}
export function moveAppointmentToStatus(
  appointments: Appointment[],
  activeId: string,
  targetStatus: AppointmentStatus,
): Appointment[] {
  const active = appointments.find((appointment) => appointment.id === activeId);
  if (!active || active.status === targetStatus) {
    return appointments;
  }
  if (!isForwardMove(active.status, targetStatus)) {
    return appointments;
  }
  return appointments.map((appointment) =>
    appointment.id === activeId
      ? { ...appointment, status: targetStatus }
      : appointment,
  );
}
export function reorderAppointments(
  appointments: Appointment[],
  activeId: string,
  overId: string,
): Appointment[] {
  const active = appointments.find((appointment) => appointment.id === activeId);
  const over = appointments.find((appointment) => appointment.id === overId);
  if (!active || !over || active.status !== over.status || activeId === overId) {
    return appointments;
  }
  const sameStatus = appointments.filter((appointment) => appointment.status === active.status);
  const rest = appointments.filter((appointment) => appointment.status !== active.status);
  const oldIndex = sameStatus.findIndex((appointment) => appointment.id === activeId);
  const newIndex = sameStatus.findIndex((appointment) => appointment.id === overId);
  if (oldIndex < 0 || newIndex < 0) {
    return appointments;
  }
  const next = [...sameStatus];
  const [moved] = next.splice(oldIndex, 1);
  next.splice(newIndex, 0, moved);
  return [...rest, ...next];
}
