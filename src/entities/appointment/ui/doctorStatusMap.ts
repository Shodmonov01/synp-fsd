import type { QueueDoctor } from '../model/types';
export const DOCTOR_STATUS_META: Record<
  QueueDoctor['doctorStatus'],
  { label: string; bg: string; color: string }
> = {
  surgery: { label: 'In surgery', bg: 'orange.50', color: 'orange.600' },
  break: { label: 'On break', bg: 'yellow.50', color: 'yellow.700' },
  reception: { label: 'In reception', bg: 'green.50', color: 'green.600' },
  'queue-closed': { label: 'Queue closed', bg: 'red.50', color: 'red.500' },
  vacation: { label: 'Vacation', bg: 'purple.50', color: 'purple.600' },
  absent: { label: 'Absent', bg: 'gray.100', color: 'gray.600' },
  available: { label: 'Available', bg: 'blue.50', color: 'blue.600' },
};
