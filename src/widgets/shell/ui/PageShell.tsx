import type { ReactNode } from 'react';

import { SHELL_NAV_TITLE } from '../model/constants';

import { Box, Button, Flex, Text, VStack } from '@chakra-ui/react';

export interface PageShellNavItem {
  id: string;
  label: string;
  description?: string;
}

export interface PageShellProps {
  activeId: string;
  items: readonly PageShellNavItem[];
  onNavigate: (id: string) => void;
  children: ReactNode;
}

export function PageShell({
  activeId,
  items,
  onNavigate,
  children,
}: PageShellProps) {
  return (
    <Flex minH='100vh' bg='bg.app' direction={{ base: 'column', lg: 'row' }}>
      <Box
        w={{ base: '100%', lg: '280px' }}
        bg='linear-gradient(180deg, #223B77 0%, #2B4A95 100%)'
        color='white'
        px={5}
        py={6}
      >
        <Text fontSize='2xl' fontWeight='700' mb={1}>
          {SHELL_NAV_TITLE}
        </Text>
        <Text fontSize='sm' color='whiteAlpha.700' mb={6}>
          Черновик FSD-архитектуры на rsbuild
        </Text>
        <VStack align='stretch' spacing={2}>
          {items.map((item) => {
            const active = item.id === activeId;

            return (
              <Button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                justifyContent='start'
                whiteSpace='normal'
                h='auto'
                py={4}
                px={4}
                borderRadius='18px'
                bg={active ? 'whiteAlpha.220' : 'transparent'}
                color='white'
                _hover={{ bg: 'whiteAlpha.220' }}
              >
                <Box textAlign='left'>
                  <Text fontWeight='600'>{item.label}</Text>
                  {item.description ? (
                    <Text fontSize='xs' color='whiteAlpha.700'>
                      {item.description}
                    </Text>
                  ) : null}
                </Box>
              </Button>
            );
          })}
        </VStack>
      </Box>
      <Box flex='1' minW={0} p={{ base: 4, md: 6 }}>
        {children}
      </Box>
    </Flex>
  );
}
