import type { Visit, VisitStatus } from './types';

export const STATUS_COLORS: Record<VisitStatus, { bg: string; color: string }> = {
  scheduled: { bg: 'blue.50', color: 'blue.600' },
  'on-route': { bg: 'orange.50', color: 'orange.700' },
  completed: { bg: 'green.50', color: 'green.600' },
  cancelled: { bg: 'red.50', color: 'red.600' }
};

export function seedVisits(): Visit[] {
  return [
    {
      id: 'home-1',
      patientName: 'Каримова Н.Р.',
      address: 'г. Ташкент, Чиланзар, 12-18',
      doctor: 'Рахимов Д.Н.',
      plannedAt: '2026-03-30 14:30',
      status: 'scheduled',
      comment: 'Повторный осмотр на дому'
    },
    {
      id: 'home-2',
      patientName: 'Назарова Е.П.',
      address: 'г. Ташкент, Мирзо-Улугбек, 7-42',
      doctor: 'Азимова С.Р.',
      plannedAt: '2026-03-30 15:00',
      status: 'on-route'
    },
    {
      id: 'home-3',
      patientName: 'Усупов А.К.',
      address: 'г. Ташкент, Юнусабад, 19-8',
      doctor: 'Омонов С.Р.',
      plannedAt: '2026-03-29 17:20',
      status: 'completed'
    }
  ];
}
