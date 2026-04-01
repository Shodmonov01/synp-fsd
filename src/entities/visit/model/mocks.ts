import type { Visit } from './types';

const TODAY = new Date();
const formatDate = (offsetDays: number) => {
  const date = new Date(TODAY);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
};

export const MOCK_VISITS: Visit[] = [
  {
    id: 'visit-1',
    date: formatDate(0),
    time: '09:00',
    doctor: 'Омонов С.Р.',
    department: 'Терапия',
    cabinet: '12',
    type: 'consultation',
    urgency: 'normal',
    status: 'planned',
    notes: 'Первичный приём',
    services: [
      { id: 'service-1', title: 'Осмотр', status: 'scheduled' },
      { id: 'service-2', title: 'Консультация', status: 'scheduled' }
    ]
  },
  {
    id: 'visit-2',
    date: formatDate(0),
    time: '10:30',
    doctor: 'Рахимов Д.Н.',
    department: 'Хирургия',
    cabinet: '15',
    type: 'procedure',
    urgency: 'urgent',
    status: 'in-progress',
    notes: 'Пациент уже в кабинете',
    services: [{ id: 'service-3', title: 'Перевязка', status: 'in-progress' }]
  },
  {
    id: 'visit-3',
    date: formatDate(-1),
    time: '14:00',
    doctor: 'Азимова С.Р.',
    department: 'Кардиология',
    cabinet: '8',
    type: 'diagnostics',
    urgency: 'low',
    status: 'completed',
    services: [
      { id: 'service-4', title: 'ЭКГ', status: 'done' },
      { id: 'service-5', title: 'Расшифровка', status: 'done' }
    ]
  }
];
