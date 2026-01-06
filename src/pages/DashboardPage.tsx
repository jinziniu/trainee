import { Flex, Text, Button, HStack } from "@chakra-ui/react";

import { FiPlus } from "react-icons/fi";
import { StatsSection } from "../components/ui/Dashboard/StatsSection";
import { DashboardBottomRow } from "../components/ui/Dashboard/Usercard/DashboardBottomRow";
import { useEffect } from "react";
import { api } from "../apis/cilent";

export function HeaderRow() {
  return (
    <Flex
      w="full"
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
        Dashboard
      </Text>

      <Button
        w="fit-content"
        h="40px"
        px="12px"
        py="8px"
        gap="8px"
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
          <span>Add Revenue</span>
        </HStack>
      </Button>
    </Flex>
  );
}

export default function DashboardPage() {
  useEffect(() => {
    async function fetchAuthInfo() {
      try {
        const res = await api.get("/auth_me/");
        console.log("auth_me result:", res.data);
      } catch (err) {
        console.error("auth_me error:", err);
      }
    }

    fetchAuthInfo();
  }, []);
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
      <StatsSection />

      <DashboardBottomRow />
    </Flex>
  );
}
