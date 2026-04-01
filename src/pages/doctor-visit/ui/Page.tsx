import { seedVisits, STATUS_COLORS } from '../../../entities/home-visit';
import { AppTable, type AppTableColumn, PageSection, SectionCard } from '../../../shared/ui';

import { Badge, Box, Text, VStack } from '@chakra-ui/react';

const visits = seedVisits();

const columns: AppTableColumn<(typeof visits)[number]>[] = [
  {
    id: 'patient',
    header: 'Пациент',
    cell: (visit) => (
      <VStack align='start' spacing={0}>
        <Text fontWeight='600'>{visit.patientName}</Text>
        <Text fontSize='sm' color='gray.500'>
          {visit.address}
        </Text>
      </VStack>
    ),
  },
  { id: 'doctor', header: 'Врач', cell: (visit) => visit.doctor },
  { id: 'plannedAt', header: 'План', cell: (visit) => visit.plannedAt },
  {
    id: 'status',
    header: 'Статус',
    cell: (visit) => {
      const meta = STATUS_COLORS[visit.status];
      return (
        <Badge bg={meta.bg} color={meta.color} borderRadius='md' px={2.5} py={1}>
          {visit.status}
        </Badge>
      );
    },
  },
  { id: 'comment', header: 'Комментарий', cell: (visit) => visit.comment ?? 'Без комментария' },
];

export function DoctorVisitPage() {
  return (
    <VStack align='stretch' spacing={6}>
      <PageSection
        title='Выезды врача'
        description='Срез временно реализован как локальная таблица домашних визитов, чтобы модуль был собираемым.'
      >
        <Box
          h='220px'
          borderRadius='24px'
          bg='linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)'
          border='1px solid'
          borderColor='blue.100'
          p={6}
          mb={6}
        >
          <Text fontSize='lg' fontWeight='700' color='blue.900'>
            Map placeholder
          </Text>
          <Text mt={2} color='blue.700' maxW='560px'>
            Тут можно будет посадить реальную карту маршрутов. Пока оставил подготовленную
            зону, чтобы экран жил внутри FSD-слоя и спокойно собирался.
          </Text>
        </Box>
        <SectionCard bodyProps={{ p: 0 }}>
          <AppTable columns={columns} rows={visits} getRowKey={(visit) => visit.id} />
        </SectionCard>
      </PageSection>
    </VStack>
  );
}
