import { MOCK_EMK_PATIENT } from '../../../entities/patient';
import { MOCK_VISITS, URGENCY_MAP, VISIT_STATUS_MAP, VISIT_TYPE_MAP } from '../../../entities/visit';
import { AppTable, type AppTableColumn, PageSection, SectionCard, StatusBadge } from '../../../shared/ui';
import { EmkPatientSummaryCard } from '../../../widgets/patient-summary';

import { Box, HStack, Text, VStack } from '@chakra-ui/react';

const columns: AppTableColumn<(typeof MOCK_VISITS)[number]>[] = [
  {
    id: 'date',
    header: 'Дата и время',
    cell: (visit) => (
      <VStack align='start' spacing={0}>
        <Text fontWeight='600'>{visit.date}</Text>
        <Text fontSize='sm' color='gray.500'>
          {visit.time}
        </Text>
      </VStack>
    ),
  },
  {
    id: 'doctor',
    header: 'Врач',
    cell: (visit) => (
      <Box>
        <Text fontWeight='600'>{visit.doctor}</Text>
        <Text fontSize='sm' color='gray.500'>
          {visit.department}, каб. {visit.cabinet}
        </Text>
      </Box>
    ),
  },
  {
    id: 'type',
    header: 'Тип',
    cell: (visit) => (
      <HStack spacing={2}>
        <StatusBadge tone={VISIT_TYPE_MAP[visit.type].tone}>
          {VISIT_TYPE_MAP[visit.type].label}
        </StatusBadge>
        <StatusBadge tone={URGENCY_MAP[visit.urgency].tone}>
          {URGENCY_MAP[visit.urgency].label}
        </StatusBadge>
      </HStack>
    ),
  },
  {
    id: 'status',
    header: 'Статус',
    cell: (visit) => (
      <StatusBadge tone={VISIT_STATUS_MAP[visit.status].tone}>
        {VISIT_STATUS_MAP[visit.status].label}
      </StatusBadge>
    ),
  },
  {
    id: 'services',
    header: 'Услуги',
    cell: (visit) => visit.services.map((service) => service.title).join(', '),
  },
];

export function RegistrationVisitsPage() {
  return (
    <VStack align='stretch' spacing={6}>
      <EmkPatientSummaryCard patient={MOCK_EMK_PATIENT} />
      <PageSection
        title='Регистрационные визиты'
        description='Текущая FSD-страница собирает локальные entity/widget-срезы без привязки к старому проекту.'
      >
        <SectionCard bodyProps={{ p: 0 }}>
          <AppTable columns={columns} rows={MOCK_VISITS} getRowKey={(visit) => visit.id} />
        </SectionCard>
      </PageSection>
    </VStack>
  );
}
