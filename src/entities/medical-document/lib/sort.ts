import type { MedicalDocumentRow } from '../model/types';

export function medicalDocumentRowDateTimeValue(row: MedicalDocumentRow): number {
  return new Date(row.createdAt).getTime();
}

export function compareMedicalDocumentRows(
  left: MedicalDocumentRow,
  right: MedicalDocumentRow,
): number {
  return medicalDocumentRowDateTimeValue(right) - medicalDocumentRowDateTimeValue(left);
}
