import { REGISTRATION_MEDICAL_TAB_IDS } from '../../../features/change-medical-documents-tab/model/tabIds';
import { REGISTRATION_MEDICAL_TABS } from '../../../features/change-medical-documents-tab/model/tabs';
import {
  compareMedicalDocumentRows,
  extensionBadgeProps,
  MOCK_MEDICAL_DOCUMENT_ROWS,
} from '../../../entities/medical-document';
import { MOCK_EMK_PATIENT } from '../../../entities/patient';
import { MOCK_VISITS, VISIT_STATUS_MAP } from '../../../entities/visit';
import {
  AppTable,
  AppTabs,
  type AppTabItem,
  type AppTableColumn,
  PageSection,
  SectionCard,
  StatusBadge,
} from '../../../shared/ui';
import { EmkPatientSummaryCard } from '../../../widgets/patient-summary';

import { Badge, Text, VStack } from '@chakra-ui/react';

const documentColumns: AppTableColumn<(typeof MOCK_MEDICAL_DOCUMENT_ROWS)[number]>[] = [
  {
    id: 'title',
    header: 'Документ',
    cell: (row) => (
      <VStack align='start' spacing={0}>
        <Text fontWeight='600'>{row.title}</Text>
        <Text fontSize='sm' color='gray.500'>
          {row.doctor}
        </Text>
      </VStack>
    ),
  },
  { id: 'visitDate', header: 'Дата визита', cell: (row) => row.visitDate },
  { id: 'createdAt', header: 'Создан', cell: (row) => row.createdAt.replace('T', ' ') },
  {
    id: 'extension',
    header: 'Формат',
    cell: (row) => {
      const badge = extensionBadgeProps(row.extension);
      return (
        <Badge bg={badge.bg} color={badge.color} borderRadius='md' px={2.5} py={1}>
          {row.extension.toUpperCase()}
        </Badge>
      );
    },
  },
  {
    id: 'status',
    header: 'Статус',
    cell: (row) => {
      const tone =
        row.status === 'signed' ? 'success' : row.status === 'archived' ? 'neutral' : 'warning';
      const label =
        row.status === 'signed' ? 'Подписан' : row.status === 'archived' ? 'Архив' : 'Новый';
      return <StatusBadge tone={tone}>{label}</StatusBadge>;
    },
  },
];

const visitColumns: AppTableColumn<(typeof MOCK_VISITS)[number]>[] = [
  { id: 'date', header: 'Дата', cell: (visit) => `${visit.date} ${visit.time}` },
  { id: 'doctor', header: 'Врач', cell: (visit) => visit.doctor },
  { id: 'department', header: 'Отделение', cell: (visit) => visit.department },
  {
    id: 'status',
    header: 'Статус',
    cell: (visit) => (
      <StatusBadge tone={VISIT_STATUS_MAP[visit.status].tone}>
        {VISIT_STATUS_MAP[visit.status].label}
      </StatusBadge>
    ),
  },
];

export function RegistrationMedicalDocumentsPage() {
  const tabs: AppTabItem[] = REGISTRATION_MEDICAL_TABS.map((tab) => ({
    id: tab.id,
    label: tab.label,
    panel:
      tab.id === REGISTRATION_MEDICAL_TAB_IDS.documents ? (
        <SectionCard bodyProps={{ p: 0 }}>
          <AppTable
            columns={documentColumns}
            rows={[...MOCK_MEDICAL_DOCUMENT_ROWS].sort(compareMedicalDocumentRows)}
            getRowKey={(row) => row.id}
          />
        </SectionCard>
      ) : (
        <SectionCard bodyProps={{ p: 0 }}>
          <AppTable columns={visitColumns} rows={MOCK_VISITS} getRowKey={(visit) => visit.id} />
        </SectionCard>
      ),
  }));

  return (
    <VStack align='stretch' spacing={6}>
      <EmkPatientSummaryCard patient={MOCK_EMK_PATIENT} />
      <PageSection
        title='Медицинские документы'
        description='Вкладки уже работают локально и больше не зависят от старых реэкспортов.'
      >
        <AppTabs items={tabs} />
      </PageSection>
    </VStack>
  );
}
