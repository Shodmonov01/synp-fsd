import { Box, Text } from '@chakra-ui/react';
import type { Appointment } from '../../../entities/appointment/model/types';
interface QueueDragOverlayProps {
  appointment: Appointment | null;
}
export function QueueDragOverlay({ appointment }: QueueDragOverlayProps) {
  if (!appointment) {
    return null;
  }
  return (
    <Box
      bg='white'
      borderRadius='10px'
      border='1.5px solid'
      borderColor='blue.300'
      boxShadow='0 12px 32px rgba(59,130,246,0.2)'
      p='12px 14px'
      w='220px'
      transform='rotate(2deg)'
    >
      <Text fontWeight='600' fontSize='13px' color='gray.800' noOfLines={1}>
        {appointment.patientName}
      </Text>
      <Text fontSize='11px' color='gray.500' mt='2px'>
        {appointment.doctor}
      </Text>
      <Text fontSize='11px' color='gray.400'>
        {appointment.cabinet}
      </Text>
      <Text fontSize='11px' color='blue.500' mt='4px' fontWeight='500'>
        {appointment.time}
      </Text>
    </Box>
  );
}
