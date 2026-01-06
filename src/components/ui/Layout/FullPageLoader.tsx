// src/components/layout/FullPageLoader.tsx
import { Center, Spinner, Text, VStack } from "@chakra-ui/react";

export function FullPageLoader() {
  return (
    <Center w="100vw" h="100vh" bg="gray.50">
      <VStack gap={3}>
        <Spinner size="lg" />
        <Text color="gray.500">Checking your session...</Text>
      </VStack>
    </Center>
  );
}
