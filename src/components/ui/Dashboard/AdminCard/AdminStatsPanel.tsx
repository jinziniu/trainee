"use client";

import { Flex, Text, Button } from "@chakra-ui/react";

interface AdminStatsPanelProps {
  reviewedLabel?: string;
  reviewedValue: string | number;
  buttonLabel: string;
  onButtonClick?: () => void;
}

export function AdminStatsPanel({
  reviewedLabel = "Notices Reviewed:",
  reviewedValue,
  buttonLabel,
  onButtonClick,
}: AdminStatsPanelProps) {
  return (
    <Flex direction="column" gap="12px">
      <Flex
        w="full"
        h="51px"
        bg="#F4F6F7"
        borderRadius="12px"
        align="center"
        justify="space-between"
        px="16px"
      >
        <Text
          fontSize="12px"
          color="#7A7A7A"
          fontFamily="Inter, sans-serif"
          fontWeight="500"
        >
          {reviewedLabel}
        </Text>

        <Text
          fontSize="20px"
          fontWeight="700"
          color="#0D0D0D"
          fontFamily="Inter, sans-serif"
        >
          {reviewedValue}
        </Text>
      </Flex>

      <Button
        w="full"
        h="51px"
        borderRadius="12px"
        bg="#C9F8C1"
        _hover={{ bg: "#BFF2B6" }}
        color="#0D0D0D"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
        onClick={onButtonClick}
      >
        {buttonLabel}
      </Button>
    </Flex>
  );
}
