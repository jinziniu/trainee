"use client";

import { Box, Flex, Image, Text } from "@chakra-ui/react";

interface AdminProfileCardProps {
  name: string;
  role: string;
  imageSrc: string;
}

export function AdminProfileCard({
  name,
  role,
  imageSrc,
}: AdminProfileCardProps) {
  return (
    <Flex direction="column" align="center" w="full" h="127px" gap="6px">
      <Box
        w="full"
        h="85px"
        borderRadius="full"
        border="5px solid #F1F1F1"
        overflow="hidden"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Image src={imageSrc} alt={name} w="100%" h="100%" objectFit="cover" />
      </Box>

      <Text
        w="full"
        textAlign="center"
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fontSize="16px"
        lineHeight="20px"
        color="#0D0D0D"
      >
        {name}
      </Text>

      <Text
        textAlign="center"
        fontFamily="Inter, sans-serif"
        fontWeight="400"
        fontSize="12px"
        lineHeight="16px"
        color="#7A7A7A"
      >
        {role}
      </Text>
    </Flex>
  );
}
