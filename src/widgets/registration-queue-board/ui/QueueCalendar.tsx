import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';

export interface QueueCalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  markedDates: Date[];
  highlightToday?: boolean;
}

function isSameDate(left: Date, right: Date) {
  return left.toDateString() === right.toDateString();
}

export function QueueCalendar({
  selectedDate,
  onDateSelect,
  markedDates,
  highlightToday = false,
}: QueueCalendarProps) {
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(selectedDate);
    date.setDate(selectedDate.getDate() - 3 + index);
    return date;
  });

  const hasMark = (date: Date) => markedDates.some((marked) => isSameDate(marked, date));
  const today = new Date();

  return (
    <Box
      bg='white'
      border='1px solid'
      borderColor='gray.100'
      borderRadius='18px'
      p={4}
      boxShadow='0 10px 30px rgba(15, 23, 42, 0.05)'
    >
      <HStack justify='space-between' mb={4}>
        <Text fontSize='lg' fontWeight='600'>
          Календарь очереди
        </Text>
        <Text fontSize='sm' color='gray.500'>
          Выберите дату для просмотра записей
        </Text>
      </HStack>
      <HStack spacing={3} overflowX='auto' pb={1}>
        {dates.map((date) => {
          const active = isSameDate(date, selectedDate);
          const marked = hasMark(date);
          const isToday = highlightToday && isSameDate(date, today);

          return (
            <Button
              key={date.toISOString()}
              onClick={() => onDateSelect(new Date(date))}
              minW='92px'
              h='72px'
              variant='ghost'
              borderRadius='16px'
              border='1px solid'
              borderColor={active ? 'blue.300' : 'gray.100'}
              bg={active ? 'blue.50' : 'gray.50'}
              _hover={{ bg: active ? 'blue.100' : 'gray.100' }}
            >
              <VStack spacing={0.5}>
                <Text fontSize='xs' color='gray.500' textTransform='uppercase'>
                  {date.toLocaleDateString('ru-RU', { weekday: 'short' })}
                </Text>
                <Text fontSize='xl' fontWeight='700' color='gray.800'>
                  {date.getDate()}
                </Text>
                <Text fontSize='xs' color={isToday ? 'blue.600' : 'gray.500'}>
                  {isToday ? 'Сегодня' : marked ? 'Есть записи' : 'Свободно'}
                </Text>
              </VStack>
            </Button>
          );
        })}
      </HStack>
    </Box>
  );
}
