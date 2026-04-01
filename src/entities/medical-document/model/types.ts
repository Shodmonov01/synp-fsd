export type MedicalDocumentType =
  | 'analysis'
  | 'conclusion'
  | 'referral'
  | 'prescription'
  | 'report';

export interface MedicalDocumentRow {
  id: string;
  title: string;
  type: MedicalDocumentType;
  doctor: string;
  visitDate: string;
  createdAt: string;
  extension: 'pdf' | 'doc' | 'docx' | 'jpg' | 'png';
  status: 'new' | 'signed' | 'archived';
}
