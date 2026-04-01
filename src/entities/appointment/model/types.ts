export type AppointmentStatus = 'waiting' | 'queue' | 'reception' | 'done';
export interface Appointment {
  id: string;
  patientName: string;
  doctor: string;
  cabinet: string;
  time: string;
  date: string;
  note?: string;
  status: AppointmentStatus;
  direction?: string;
  service?: string;
}
export interface QueueDoctor {
  id: string;
  name: string;
  specialty: string;
  arrivalTime: string;
  departureTime: string;
  recordsCount: number;
  queueCount: number;
  completedCount: number;
  doctorStatus:
    | 'surgery'
    | 'break'
    | 'reception'
    | 'queue-closed'
    | 'vacation'
    | 'absent'
    | 'available';
}
export interface QueueColumn {
  id: AppointmentStatus;
  title: string;
  color: string;
  bgColor: string;
}
export interface AddQueueAppointmentForm {
  direction: string;
  doctor: string;
  service: string;
  date: string;
  type: 'current' | 'new';
}
