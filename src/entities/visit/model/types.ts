export type VisitStatus = 'planned' | 'in-progress' | 'completed' | 'cancelled';
export type VisitType = 'consultation' | 'procedure' | 'diagnostics' | 'follow-up';
export type VisitUrgency = 'urgent' | 'normal' | 'low';
export type ServiceStatus = 'scheduled' | 'in-progress' | 'done';

export interface VisitService {
  id: string;
  title: string;
  status: ServiceStatus;
}

export interface Visit {
  id: string;
  date: string;
  time: string;
  doctor: string;
  department: string;
  cabinet: string;
  type: VisitType;
  urgency: VisitUrgency;
  status: VisitStatus;
  notes?: string;
  services: VisitService[];
}
