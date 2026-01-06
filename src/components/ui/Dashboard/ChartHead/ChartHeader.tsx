
import { Flex, Text, Icon } from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";

type ChartHeaderProps = {
  title: string; 
  subtitle?: string; 
  periodLabel?: string;
};

export function ChartHeader({
  title,
  subtitle = "",
  periodLabel = "This Week",
}: ChartHeaderProps) {
  return (
    <Flex
      w="full" 
      h="52px"
      justify="space-between"
      align="center"
    >
 
      <Flex direction="column" gap="2px">
        <Text
          fontFamily="Inter, sans-serif"
          fontWeight="600"
          fontSize="16px"
          color="#0D0D0D"
        >
          {title}
        </Text>

        {subtitle && (
          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="400"
            fontSize="12px"
            color="#6B7280"
          >
            {subtitle}
          </Text>
        )}
      </Flex>

      
      <Flex
        w="full"
        h="32px"
        align="center"
        justify="center"
        gap="8px"
        px="14px"
        py="10px"
        border="1px solid #E5E7EB"
        borderRadius="6px"
        cursor="pointer"
        bg="white"
        _hover={{ bg: "#F9FAFB" }}
      >
        <Text
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          fontSize="12px"
          color="#0D0D0D"
        >
          {periodLabel}
        </Text>
        <Icon as={FiChevronDown} boxSize="16px" color="#6B7280" />
      </Flex>
    </Flex>
  );
}
