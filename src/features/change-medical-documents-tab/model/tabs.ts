import { REGISTRATION_MEDICAL_TAB_IDS } from './tabIds';

export const REGISTRATION_MEDICAL_TABS = [
  { id: REGISTRATION_MEDICAL_TAB_IDS.documents, label: 'Медицинские документы' },
  { id: REGISTRATION_MEDICAL_TAB_IDS.visits, label: 'Все визиты' }
] as const;
