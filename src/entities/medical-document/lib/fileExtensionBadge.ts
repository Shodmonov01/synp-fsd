import type { MedicalDocumentRow } from '../model/types';

export function extensionBadgeProps(extension: MedicalDocumentRow['extension']) {
  const palette: Record<MedicalDocumentRow['extension'], { bg: string; color: string }> = {
    pdf: { bg: 'red.50', color: 'red.600' },
    doc: { bg: 'blue.50', color: 'blue.600' },
    docx: { bg: 'blue.50', color: 'blue.600' },
    jpg: { bg: 'orange.50', color: 'orange.600' },
    png: { bg: 'green.50', color: 'green.600' }
  };

  return palette[extension];
}
