
import { Flex, Box, Text, Badge } from "@chakra-ui/react";
import { StatIconBox } from "../StatIconBox";

type MiniStatCardProps = {
  iconSrc: string; 
  value: string; 
  label: string; 
  change?: string; 
};

export function MiniStatCard({
  iconSrc,
  value,
  label,
  change,
}: MiniStatCardProps) {
  return (
    <Flex
      h="79px"
      p="16px"
      gap="20px"
      align="center"
      bg="white"
      borderRadius="12px"
      border="1px solid #F0F0F0"
      boxShadow="0 1px 2px rgba(16,24,40,0.04)"
    >
    
      <StatIconBox src={iconSrc} />

    
      <Box flex="1">
        <Flex align="center" gap="8px">
          <Text fontWeight="600" fontSize="16px" color="#0D0D0D">
            {value}
          </Text>
          {change && (
            <Badge
              bg="#EAFBEB"
              color="#20A020"
              fontSize="12px"
              fontWeight="500"
              px="6px"
              py="2px"
              borderRadius="6px"
            >
              {change}
            </Badge>
          )}
        </Flex>
        <Text fontSize="13px" color="#6B7280" mt="4px">
          {label}
        </Text>
      </Box>
    </Flex>
  );
}
