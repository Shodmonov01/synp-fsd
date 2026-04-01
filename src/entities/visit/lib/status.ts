import type { StatusTone } from '../../../shared/types';
import type { ServiceStatus, VisitStatus, VisitType, VisitUrgency } from '../model/types';

export interface StatusMapping<TValue extends string> {
  label: string;
  tone: StatusTone;
  value: TValue;
}

export const VISIT_STATUS_MAP: Record<VisitStatus, StatusMapping<VisitStatus>> = {
  planned: { value: 'planned', label: 'Запланирован', tone: 'info' },
  'in-progress': { value: 'in-progress', label: 'Идёт приём', tone: 'warning' },
  completed: { value: 'completed', label: 'Завершён', tone: 'success' },
  cancelled: { value: 'cancelled', label: 'Отменён', tone: 'urgent' }
};

export const VISIT_TYPE_MAP: Record<VisitType, StatusMapping<VisitType>> = {
  consultation: { value: 'consultation', label: 'Консультация', tone: 'info' },
  procedure: { value: 'procedure', label: 'Процедура', tone: 'warning' },
  diagnostics: { value: 'diagnostics', label: 'Диагностика', tone: 'neutral' },
  'follow-up': { value: 'follow-up', label: 'Повторный приём', tone: 'success' }
};

export const URGENCY_MAP: Record<VisitUrgency, StatusMapping<VisitUrgency>> = {
  urgent: { value: 'urgent', label: 'Срочно', tone: 'urgent' },
  normal: { value: 'normal', label: 'Планово', tone: 'info' },
  low: { value: 'low', label: 'Низкий приоритет', tone: 'neutral' }
};

export const SERVICE_STATUS_MAP: Record<ServiceStatus, StatusMapping<ServiceStatus>> = {
  scheduled: { value: 'scheduled', label: 'Запланировано', tone: 'info' },
  'in-progress': { value: 'in-progress', label: 'В работе', tone: 'warning' },
  done: { value: 'done', label: 'Готово', tone: 'success' }
};
