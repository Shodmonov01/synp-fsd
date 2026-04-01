export const SHELL_NAV_TITLE = 'Synapse FSD';
export const SHELL_NAV_DEFAULT_ID = 'registration-queue';
export const SHELL_STRIP_TOP = '#223B77';
export const SHELL_STRIP_BOTTOM = '#3153A4';
export const SIDEBAR_COLLAPSED_STORAGE_KEY = 'synapse-fsd-sidebar-collapsed';

export const SHELL_NAV_SECTIONS = [
  { id: 'registration-queue', label: 'Очередь', description: 'Живая очередь и DnD-борд' },
  { id: 'registration-visits', label: 'Визиты', description: 'Расписание и история визитов' },
  {
    id: 'registration-medical-documents',
    label: 'Документы',
    description: 'Документы пациента и вкладки',
  },
  { id: 'doctor-visit', label: 'Выезды врача', description: 'Домашние визиты и карта' },
] as const;
