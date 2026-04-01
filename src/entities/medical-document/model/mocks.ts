import type { MedicalDocumentRow } from './types';

export const MOCK_MEDICAL_DOCUMENT_ROWS: MedicalDocumentRow[] = [
  {
    id: 'document-1',
    title: 'Заключение терапевта',
    type: 'conclusion',
    doctor: 'Омонов С.Р.',
    visitDate: '2026-03-30',
    createdAt: '2026-03-30T09:40:00',
    extension: 'pdf',
    status: 'signed'
  },
  {
    id: 'document-2',
    title: 'Направление на ЭКГ',
    type: 'referral',
    doctor: 'Азимова С.Р.',
    visitDate: '2026-03-29',
    createdAt: '2026-03-29T11:15:00',
    extension: 'docx',
    status: 'new'
  },
  {
    id: 'document-3',
    title: 'Результаты анализа крови',
    type: 'analysis',
    doctor: 'Рахимов Д.Н.',
    visitDate: '2026-03-28',
    createdAt: '2026-03-28T16:20:00',
    extension: 'pdf',
    status: 'archived'
  }
];
