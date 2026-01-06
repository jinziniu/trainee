// src/components/products/ProductListRowShell.tsx
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import type { Product } from "./data/Product";

export default function ProductListRowShell({ product }: { product: Product }) {
  // 放在组件里，渲染徽章
  const badge = product.status !== "ok" && (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius="8px"
      fontSize="14px"
      fontWeight={500}
      {...(product.status === "removed"
        ? {
            // Removed
            w: "95px",
            h: "34px",
            px: "12px",
            py: "6px",
            bg: "#FFE5E8", // var(--danger)
            color: "#C12E2E",
          }
        : {
            // Reminder Sent
            w: "131px",
            h: "34px",
            px: "16px",
            py: "6px",
            bg: "#FFEFE7",
            color: "#B76B00",
            gap: "8px",
          })}
    >
      {product.status === "removed" ? "Removed" : "Reminder Sent"}
    </Box>
  );

  return (
    // 外层：1172 × 100
    <Flex w="1172px" h="100px" align="center" bg="white" borderRadius="8px">
      {/* 内层容器：1132 × 68，圆角 8 */}
      <Flex
        w="1132px"
        h="68px"
        mx="auto"
        bg="#FFFFFF"
        borderRadius="8px"
        align="center"
        justify="flex-start"
        px="0" // 数值里未给 padding，这里先 0
        gap="16px"
      >
        {/* 左侧 group35264：width 316 = 图片(68) + 间距(16) + 文本块(232) */}
        <Flex w="316px" h="68px" align="center" gap="16px">
          {/* 图片：68 × 68，圆角 8 */}
          <Box
            w="68px"
            h="68px"
            borderRadius="8px"
            overflow="hidden"
            bg="#F4F6F7"
          >
            <Image
              src={product.image}
              alt={product.title}
              w="full"
              h="full"
              objectFit="cover"
            />
          </Box>

          <Box w="full  " h="49px" overflow="hidden">
            <Text
              fontFamily="Inter, sans-serif"
              fontWeight={500}
              fontSize="16px"
              lineHeight="160%"
              color="#161819"
            >
              {product.title}
            </Text>
            <Text
              fontFamily="Inter, sans-serif"
              fontWeight={400}
              fontSize="12px"
              lineHeight="160%"
              color="#7A7A7A"
            >
              {product.url}
            </Text>
          </Box>
        </Flex>

        {/* 中间：红色状态胶囊（95 × 34，圆角 8） */}
        {badge}
        {/* 右侧按钮区 */}
        <Flex ml="auto" align="center" gap="12px">
          {/* 黑色按钮：101 × 54，圆角 8，backdrop-filter: blur(8px) */}
          <Box
            as="button"
            w="full"
            h="54px"
            borderRadius="8px"
            bg="#161819"
            color="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight={500}
            fontSize="14px"
            backdropFilter="blur(8px)"
            _hover={{ bg: "#262626" }}
          >
            Source
          </Box>

          {/* 绿色按钮：160 × 54，圆角 8，padding 16/24 */}
          <Box
            as="button"
            w="full"
            h="54px"
            borderRadius="8px"
            bg="#C9F8C1"
            color="#0D0D0D"
            fontFamily="Inter, sans-serif"
            fontWeight={500}
            fontSize="14px"
            px="24px"
            py="16px"
            _hover={{ bg: "#BFF2B7" }}
          >
            View Details
          </Box>
        </Flex>
      </Flex>
    </Flex>
  );
}
