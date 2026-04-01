import type * as React from 'react';

import {
  closestCorners,
  DndContext,
  DragOverlay,
  PointerSensor,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { AddIcon } from '@chakra-ui/icons';
import { Badge, Box, Button, Flex, Text, VStack } from '@chakra-ui/react';

import { queueTitleDate } from '../../../entities/appointment/lib/queue';
import { MOCK_QUEUE_DOCTORS, QUEUE_COLUMNS } from '../../../entities/appointment/model/mocks';
import type { Appointment, AppointmentStatus } from '../../../entities/appointment/model/types';
import {
  moveAppointmentToStatus,
  reorderAppointments,
  resolveTargetStatus,
} from '../../../features/move-queue-appointment/lib/dnd';
import { useQueueBoard } from '../model/useQueueBoard';
import { QueueCalendar } from './QueueCalendar';
import { QueueDoctorsTable } from './QueueDoctorsTable';
import { QueueDragOverlay } from './QueueDragOverlay';

interface QueueBoardWidgetProps {
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  onAddAppointment?: () => void;
}

function QueueAppointmentCard({ appointment }: { appointment: Appointment }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: appointment.id,
  });

  return (
    <Box
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      opacity={isDragging ? 0.45 : 1}
      bg='white'
      border='1px solid'
      borderColor='gray.100'
      borderRadius='14px'
      p={3}
      cursor='grab'
      boxShadow='0 10px 24px rgba(15, 23, 42, 0.05)'
      {...listeners}
      {...attributes}
    >
      <Flex justify='space-between' align='start' gap={3}>
        <Box minW={0}>
          <Text fontWeight='600' color='gray.800' noOfLines={1}>
            {appointment.patientName}
          </Text>
          <Text fontSize='sm' color='gray.500' noOfLines={1}>
            {appointment.doctor}
          </Text>
        </Box>
        <Badge bg='blue.50' color='blue.600' borderRadius='md'>
          {appointment.time}
        </Badge>
      </Flex>
      <Text mt={2} fontSize='sm' color='gray.600'>
        {appointment.service ?? appointment.direction ?? 'Консультация'}
      </Text>
      <Text mt={1} fontSize='xs' color='gray.400'>
        {appointment.cabinet}
      </Text>
    </Box>
  );
}

function QueueColumn({
  status,
  appointments,
}: {
  status: AppointmentStatus;
  appointments: Appointment[];
}) {
  const column = QUEUE_COLUMNS.find((item) => item.id === status);
  const { setNodeRef, isOver } = useDroppable({ id: status });

  if (!column) {
    return null;
  }

  return (
    <Box
      ref={setNodeRef}
      bg={column.bgColor}
      border='1px solid'
      borderColor={isOver ? 'blue.300' : 'transparent'}
      borderRadius='18px'
      p={4}
      minH='320px'
    >
      <Flex justify='space-between' align='center' mb={4}>
        <Text fontWeight='700' color={column.color}>
          {column.title}
        </Text>
        <Badge bg='white' color={column.color} borderRadius='md'>
          {appointments.length}
        </Badge>
      </Flex>
      <VStack spacing={3} align='stretch'>
        {appointments.map((appointment) => (
          <QueueAppointmentCard key={appointment.id} appointment={appointment} />
        ))}
        {appointments.length === 0 ? (
          <Text fontSize='sm' color='gray.500'>
            Пока пусто
          </Text>
        ) : null}
      </VStack>
    </Box>
  );
}

export function QueueBoardWidget({
  appointments,
  setAppointments,
  onAddAppointment,
}: QueueBoardWidgetProps) {
  const {
    activeId,
    setActiveId,
    selectedDate,
    setSelectedDate,
    filteredAppointments,
    markedDates,
    activeAppointment,
    columnIds,
  } = useQueueBoard(appointments, setAppointments);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveId(String(active.id));
  };

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const targetStatus = resolveTargetStatus(
      appointments,
      String(active.id),
      String(over.id),
      columnIds,
    );
    if (!targetStatus) {
      return;
    }
    setAppointments((current) =>
      moveAppointmentToStatus(current, String(active.id), targetStatus),
    );
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over) return;
    setAppointments((current) =>
      reorderAppointments(current, String(active.id), String(over.id)),
    );
  };

  return (
    <Box minH='100vh' bg='gray.50'>
      <Box maxW='1400px' mx='auto' px={{ base: 3, md: 6 }} py={5}>
        <QueueCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          markedDates={markedDates}
          highlightToday
        />
        <Box
          mt={5}
          bg='white'
          borderRadius='14px'
          border='1px solid'
          borderColor='gray.100'
          boxShadow='0 1px 6px rgba(0,0,0,0.05)'
          p='18px'
        >
          <Flex justify='space-between' align='center' mb='16px'>
            <Box>
              <Text fontWeight='600' fontSize='15px' color='gray.800'>
                Queue for {queueTitleDate(selectedDate)}
              </Text>
              <Text fontSize='12px' color='gray.400' mt='1px'>
                {filteredAppointments.length} appointments. Forward-only moves are allowed.
              </Text>
            </Box>
            <Button
              leftIcon={<AddIcon boxSize='11px' />}
              size='sm'
              bg='#243F82'
              color='white'
              borderRadius='10px'
              px={4}
              h='36px'
              fontSize='13px'
              fontWeight='500'
              _hover={{ bg: '#1a2f63' }}
              onClick={onAddAppointment}
            >
              Add appointment
            </Button>
          </Flex>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          >
            <Box
              display='grid'
              gridTemplateColumns={{ base: '1fr', xl: 'repeat(4, minmax(0, 1fr))' }}
              gap={4}
            >
              {columnIds.map((status) => (
                <QueueColumn
                  key={status}
                  status={status}
                  appointments={filteredAppointments.filter(
                    (appointment) => appointment.status === status,
                  )}
                />
              ))}
            </Box>
            <DragOverlay>
              <QueueDragOverlay appointment={activeAppointment} />
            </DragOverlay>
          </DndContext>
        </Box>
        <QueueDoctorsTable doctors={MOCK_QUEUE_DOCTORS} />
      </Box>
    </Box>
  );
}
