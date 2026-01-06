import { Flex, Image, Text } from "@chakra-ui/react";

export function Menucard({
  icon,
  label,
  isActive,
  onClick,
}: {
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <Flex
      as="button"
      direction="row"
      align="center"
      gap="8px"
      px="12px"
      py="12px"
      w="full"
      h="46px"
      borderRadius="6px"
      bg={isActive ? "#EAFBEB" : "transparent"}
      transition="background 0.15s ease"
      _hover={{ bg: isActive ? "#EAFBEB" : "#F9F9F9" }}
      onClick={onClick}
    >
      <Image src={icon} alt={label} boxSize="20px" />
      <Text
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        fontSize="14px"
        lineHeight="150%"
        color="#0D0D0D"
      >
        {label}
      </Text>
    </Flex>
  );
}
