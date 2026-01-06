// src/components/dashboard/UserListItem.tsx
import { Flex, Box, Text, Image } from "@chakra-ui/react";

interface UserListItemProps {
  avatarSrc: string; // 自己的头像
  name: string;
  company?: string;
  rightText: string; // ✅ 右侧 Listing 文本
  avatarBg?: string; // 可选：头像背景色
}

export function UserListItem({
  avatarSrc,
  name,
  company = "Company name",
  rightText,
  avatarBg = "#EAFBEB",
}: UserListItemProps) {
  return (
    <Flex
      w="full"
      h="51px"
      borderRadius="8px"
      align="center"
      justify="space-between"
      px="12px"
      bg="white"
      _hover={{ bg: "#FAFAFA" }}
      transition="background 0.2s ease"
    >
      {/* 左侧头像 + 名字 + 公司 */}
      <Flex align="center" gap="12px">
        <Box
          w="32px"
          h="32px"
          borderRadius="full"
          bg={avatarBg}
          overflow="hidden"
        >
          <Image
            src={avatarSrc}
            alt={name}
            w="full"
            h="full"
            objectFit="cover"
          />
        </Box>

        <Box>
          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="500"
            fontSize="14px"
            color="#0D0D0D"
          >
            {name}
          </Text>
          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="400"
            fontSize="12px"
            color="#7A7A7A"
          >
            {company}
          </Text>
        </Box>
      </Flex>

      {/* 右侧 Listing 文本 */}
      <Text
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        fontSize="14px"
        color="#7A7A7A"
      >
        {rightText}
      </Text>
    </Flex>
  );
}
