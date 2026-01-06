
import { Flex, Text } from "@chakra-ui/react";

interface CardHeaderProps {
  title: string;
  rightText?: string; 
  bg?: string;
  color?: string;
}

export function CardHeader({
  title,
  rightText,
  bg = "transparent",
  color = "#161819",
}: CardHeaderProps) {
  return (
    <Flex
      w="full" 
      h="29px"
      align="center"
      justify="space-between"
      bg={bg}
    >
  
      <Text
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fontSize="16px"
        lineHeight="20px"
        color={color}
      >
        {title}
      </Text>

   
      {rightText && (
        <Text
          w="full"
          h="22px"
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          fontSize="14px"
          lineHeight="160%"
          color="#7A7A7A"
          textAlign="right"
          cursor="pointer"
          _hover={{ textDecoration: "underline" }}
        >
          {rightText}
        </Text>
      )}
    </Flex>
  );
}
