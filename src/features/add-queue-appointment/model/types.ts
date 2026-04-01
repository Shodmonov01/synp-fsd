export interface AddQueueAppointmentPayload {
  direction: string;
  doctor: string;
  service: string;
  date: string;
  type: 'current' | 'new';
}
