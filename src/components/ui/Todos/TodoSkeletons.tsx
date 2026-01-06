import { Box, VStack, Skeleton, SkeletonText } from "@chakra-ui/react";

export function UsersSkeleton() {
  return (
    <VStack align="start" gap="8px">
      {Array.from({ length: 4 }).map((_, i) => (
        <Box key={i} w="100%">
          <Skeleton height="16px" mb="4px" width="40%" />
          <Skeleton height="12px" width="60%" />
        </Box>
      ))}
    </VStack>
  );
}

export function TodoListsSkeleton() {
  return (
    <VStack align="start" gap="8px" w="100%">
      {Array.from({ length: 4 }).map((_, i) => (
        <Box key={i} p="8px" rounded="md" bg="gray.50" w="100%">
          <SkeletonText noOfLines={2} gap="3" />
        </Box>
      ))}
    </VStack>
  );
}

export function ItemsSkeleton() {
  return (
    <VStack align="start" gap="8px" w="100%">
      {Array.from({ length: 3 }).map((_, i) => (
        <Box key={i} p="8px" rounded="md" bg="gray.50" w="100%">
          <Skeleton height="16px" mb="4px" width="50%" />
          <Skeleton height="12px" width="30%" />
        </Box>
      ))}
    </VStack>
  );
}
