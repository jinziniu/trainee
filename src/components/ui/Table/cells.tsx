
import { Box, Text, Image } from "@chakra-ui/react";


export function NameWithEmail({
  name,
  email,
  avatar,
}: {
  name: string;
  email: string;
  avatar: string;
}) {
  return (
    <Box display="flex" alignItems="center" gap="12px">
  
      <Image
        src={avatar}
        alt={name}
        w="40px"
        h="40px"
        borderRadius="full"
        objectFit="cover"
      />
      <Box>
        <Text fontWeight={600} color="#111827">
          {name}
        </Text>
        <Text fontSize="12px" color="#6B7280">
          {email}
        </Text>
      </Box>
    </Box>
  );
}

export function Pill({
  label,
  tone,
}: {
  label: string;
  tone: "green" | "red" | "purple" | "blue";
}) {
  const map = {
    green: { bg: "#39DF2B1A", color: "#39DF2B" },
    red: { bg: "#FFE3E3", color: "#B91C1C" },
    purple: { bg: "#EDEBFE", color: "#6D28D9" },
    blue: { bg: "#E0F2FE", color: "#075985" },
  } as const;

  return (
    <Box
      as="span"
      px="10px"
      py="6px"
      borderRadius="999px"
      fontWeight={600}
      bg={map[tone].bg}
      color={map[tone].color}
      display="inline-block"
    >
      {label}
    </Box>
  );
}
