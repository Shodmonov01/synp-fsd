import { Badge, Box, Text } from '@chakra-ui/react';
import type { QueueDoctor } from '../../../entities/appointment/model/types';
import { DOCTOR_STATUS_META } from '../../../entities/appointment/ui/doctorStatusMap';
import { AppTable, type AppTableColumn, TableToolbar } from '../../../shared/ui';
const columns: AppTableColumn<QueueDoctor>[] = [
  {
    id: 'doctor',
    header: 'Doctor',
    cell: (doctor) => (
      <Box>
        <Text fontSize='13px' fontWeight='500'>
          {doctor.name}
        </Text>
        <Text fontSize='11px' color='gray.500'>
          {doctor.specialty}
        </Text>
      </Box>
    ),
  },
  { id: 'arrival', header: 'Arrival', cell: (doctor) => doctor.arrivalTime },
  { id: 'departure', header: 'Departure', cell: (doctor) => doctor.departureTime },
  { id: 'records', header: 'Records', cell: (doctor) => doctor.recordsCount },
  { id: 'queue', header: 'Queue', cell: (doctor) => doctor.queueCount },
  { id: 'completed', header: 'Completed', cell: (doctor) => doctor.completedCount },
  {
    id: 'status',
    header: 'Doctor status',
    cell: (doctor) => {
      const status = DOCTOR_STATUS_META[doctor.doctorStatus];
      return (
        <Badge bg={status.bg} color={status.color} borderRadius='6px' px={2.5} py={1}>
          {status.label}
        </Badge>
      );
    },
  },
];
interface QueueDoctorsTableProps {
  doctors: QueueDoctor[];
}
export function QueueDoctorsTable({ doctors }: QueueDoctorsTableProps) {
  return (
    <Box mt={5}>
      <TableToolbar title='Doctors queue table' borderTopRadius='16px' />
      <AppTable
        columns={columns}
        rows={doctors}
        getRowKey={(doctor) => doctor.id}
        variant='simple'
      />
    </Box>
  );
}
