import type { EmkPatientSummary } from '../../../entities/patient';

import { EditIcon, PhoneIcon } from '@chakra-ui/icons';
import { Avatar, Box, Button, HStack, SimpleGrid, Text, VStack } from '@chakra-ui/react';

export interface EmkPatientSummaryCardProps {
  patient: EmkPatientSummary;
  onEdit?: () => void;
}

export function EmkPatientSummaryCard({
  patient,
  onEdit,
}: EmkPatientSummaryCardProps) {
  return (
    <Box
      bg='linear-gradient(135deg, #233a77 0%, #3153a4 100%)'
      color='white'
      borderRadius='28px'
      p={{ base: 5, md: 7 }}
      boxShadow='0 24px 60px rgba(35, 58, 119, 0.18)'
    >
      <HStack align='start' justify='space-between' spacing={6} flexWrap='wrap'>
        <HStack spacing={4} align='start'>
          <Avatar name={patient.avatarName ?? patient.fullName} size='xl' />
          <VStack align='start' spacing={2}>
            <Text fontSize='sm' color='whiteAlpha.700'>
              Медицинская карточка
            </Text>
            <Text fontSize={{ base: 'xl', md: '2xl' }} fontWeight='700'>
              {patient.fullName}
            </Text>
            <HStack spacing={3} flexWrap='wrap'>
              <Box px={3} py={1} bg='whiteAlpha.200' borderRadius='full'>
                <Text fontSize='sm'>{patient.careCategoryLabel}</Text>
              </Box>
              {patient.isVip ? (
                <Box px={3} py={1} bg='orange.200' color='orange.900' borderRadius='full'>
                  <Text fontSize='sm' fontWeight='600'>
                    VIP
                  </Text>
                </Box>
              ) : null}
            </HStack>
          </VStack>
        </HStack>
        <VStack align={{ base: 'start', md: 'end' }} spacing={2}>
          <Text fontSize='sm' color='whiteAlpha.800'>
            {patient.patientIdLabel}
          </Text>
          <Text fontSize='sm' color='whiteAlpha.800'>
            {patient.ageAndGender}
          </Text>
          <Button
            leftIcon={<EditIcon />}
            onClick={onEdit}
            borderRadius='full'
            bg='white'
            color='brand.500'
            _hover={{ bg: 'gray.100' }}
          >
            Редактировать
          </Button>
        </VStack>
      </HStack>
      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={4} mt={6}>
        <Box>
          <Text fontSize='xs' color='whiteAlpha.700'>
            ПИНФЛ
          </Text>
          <Text fontWeight='600'>{patient.pinfl}</Text>
        </Box>
        <Box>
          <Text fontSize='xs' color='whiteAlpha.700'>
            Дата рождения
          </Text>
          <Text fontWeight='600'>{patient.dateOfBirth}</Text>
        </Box>
        <Box>
          <Text fontSize='xs' color='whiteAlpha.700'>
            Контакт
          </Text>
          <HStack spacing={2}>
            <PhoneIcon boxSize={3} />
            <Text fontWeight='600'>{patient.contactPhone}</Text>
          </HStack>
        </Box>
        <Box>
          <Text fontSize='xs' color='whiteAlpha.700'>
            Адрес
          </Text>
          <Text fontWeight='600'>{patient.residence}</Text>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
