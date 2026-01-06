import { Flex, Text } from "@chakra-ui/react";
import adminAvatar from "../../../static/carl.svg";
import { AdminProfileCard } from "./AdminProfileCard";
import { AdminStatsPanel } from "./AdminStatsPanel";
export function TopAdminCard() {
  return (
    <Flex
      w="full"
      h="236px"
      bg="white"
      border="1px solid #F0F0F0"
      borderRadius="24px"
      boxShadow="0 1px 2px rgba(16,24,40,0.04)"
      p="16px"
      direction="column"
      gap="16px"
      overflow="hidden"
    >
      <Flex w="full" h="40px" justify="space-between" align="center">
        <Text
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          fontSize="18px"
          lineHeight="160%"
          color="#0D0D0D"
        >
          Top Admin
        </Text>

        <Text
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          fontSize="14px"
          lineHeight="160%"
          color="#0D0D0D"
          textAlign="right"
          cursor="pointer"
          _hover={{ textDecoration: "underline" }}
        >
          View all
        </Text>
      </Flex>
      <Flex gap="16px" align="flex-start">
        <AdminProfileCard
          name="Carl Meadows"
          role="Admin"
          imageSrc={adminAvatar}
        />

        <AdminStatsPanel
          reviewedValue="23,353"
          buttonLabel="View Details"
          onButtonClick={() => console.log("Clicked View Details")}
        />
      </Flex>
    </Flex>
  );
}
