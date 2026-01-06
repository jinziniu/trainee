// src/components/dashboard/TopListCard.tsx
import { Box, Flex } from "@chakra-ui/react";
import { CardHeader } from "../ChartHead/CardHeader";
import { UserListItem } from "./UserListItem";

interface TopListCardProps {
  title: string;
  users: {
    avatarSrc: string;
    name: string;
    rightText: string;
    avatarBg?: string;
  }[];
}

export function TopListCard({ title, users }: TopListCardProps) {
  return (
    <Flex
      w="full"
      h="337px"
      bg="white"
      border="1px solid #F0F0F0"
      borderRadius="12px"
      boxShadow="0 1px 2px rgba(16,24,40,0.04)"
      p="16px"
      direction="column"
      align="center"
    >
      <Box w="full" h="312px">
        <CardHeader title={title} rightText="View all" />
        <Flex direction="column" w="333.32px" h="267px" mt="12px" gap="8px">
          {users.map((user, idx) => (
            <UserListItem
              key={idx}
              avatarSrc={user.avatarSrc}
              name={user.name}
              rightText={user.rightText}
              avatarBg={user.avatarBg}
            />
          ))}
        </Flex>
      </Box>
    </Flex>
  );
}
