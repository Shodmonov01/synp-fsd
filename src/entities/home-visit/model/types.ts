export type VisitStatus = 'scheduled' | 'on-route' | 'completed' | 'cancelled';

export interface Visit {
  id: string;
  patientName: string;
  address: string;
  doctor: string;
  plannedAt: string;
  status: VisitStatus;
  comment?: string;
}
