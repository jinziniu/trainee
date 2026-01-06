import { FiPlus } from "react-icons/fi";
import { Flex, Text, Button, HStack, Box } from "@chakra-ui/react";

import Table from "../components/ui/Table/SharedTable";
import { NameWithEmail, Pill } from "../components/ui/Table/cells";
import { users } from "../components/ui/Table/data/users";
import { IconButton } from "@chakra-ui/react";
import { MoreHorizontal } from "lucide-react";
import TableShell from "../components/ui/Table/TableShell";

export function HeaderRow() {
  return (
    <Flex
      w="100%"
      mx="auto"
      h="40px"
      align="center"
      justify="space-between"
      px="24px"
    >
      <Text
        fontSize="24px"
        fontWeight="500"
        lineHeight="150%"
        color="#0D0D0D"
        fontFamily="Inter, sans-serif"
      >
        Users
      </Text>

      <Button
        h="40px"
        px="16px"
        borderRadius="8px"
        bg="#C9F8C1"
        color="#0D0D0D"
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        fontSize="14px"
        lineHeight="150%"
        _hover={{ bg: "#BFF2B7" }}
      >
        <HStack gap="8px">
          <FiPlus size="20px" />
          <span>Add New User</span>
        </HStack>
      </Button>
    </Flex>
  );
}

export default function UsersPage() {
  const columns = ["User", "Project Name", "Project Revenue", "Status", ""];

  // ✅ 构建行数据
  const rows = users.map((u) => [
    <NameWithEmail name={u.name} email={u.email} avatar={u.avatar} />,
    <Text fontWeight={600}>{u.projectName}</Text>,
    <Text fontWeight={600}>€ {u.revenue}</Text>,
    <Pill
      label={u.status}
      tone={
        u.status === "In Negotiation"
          ? "purple"
          : u.status === "Closed - Won"
          ? "green"
          : "red"
      }
    />,
    <IconButton
      aria-label="more"
      variant="ghost"
      p="6px"
      h="32px"
      _hover={{ bg: "transparent" }}
    >
      <MoreHorizontal size={18} />
    </IconButton>,
  ]);

  return (
    <Flex
      direction="column"
      w="full"
      align="center"
      bg="#F7F8FA"
      gap="24px"
      py="24px"
    >
      <HeaderRow />
      <TableShell>
        <Box w="full">
          <Table title="" columns={columns} rows={rows} />
        </Box>
      </TableShell>
    </Flex>
  );
}
