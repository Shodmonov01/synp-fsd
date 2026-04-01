export const REGISTRATION_MEDICAL_TAB_IDS = {
  documents: 'documents',
  visits: 'visits'
} as const;

export type RegistrationMedicalTabId =
  (typeof REGISTRATION_MEDICAL_TAB_IDS)[keyof typeof REGISTRATION_MEDICAL_TAB_IDS];
