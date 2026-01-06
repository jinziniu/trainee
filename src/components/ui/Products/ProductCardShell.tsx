
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import type { Product } from "./data/Product"; 

interface ProductCardShellProps {
  product: Product;
}

export function ProductCardShell({ product }: ProductCardShellProps) {
  return (
    <Box
      w="full"
      h="386.5px"
      bg="#FFFFFF"
      borderRadius="24px"
      boxShadow="0px 1px 3px rgba(0,0,0,0.08)"
      p="12px"
      display="flex"
      flexDirection="column"
      overflow="hidden"
    >

      <Box
        position="relative"
        w="full"
        h="243px"
        borderRadius="20px"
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

        <Box
          position="absolute"
          top="12px"
          left="12px"
          w="79px"
          h="26px"
          borderRadius="8px"
          bg="rgba(133,133,133,0.2)" // #85858533
          backdropFilter="blur(8px)"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Text fontSize="12px" fontWeight={600} color="#161819" lineHeight="1">
            {product.status === "removed"
              ? "Removed"
              : product.status === "reminder_sent"
              ? "Reminder"
              : ""}
          </Text>
        </Box>
      </Box>

 

      <Box w="240px" h="49px" mt="12px">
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

 
      <Flex h="34px" mt="12px" align="center" justify="space-between">

        <Box
          as="button"
          w="107px"
          h="34px"
          bg="#C9F8C1"
          borderRadius="10px"
          fontFamily="Inter, sans-serif"
          fontWeight={500}
          fontSize="14px"
          color="#0D0D0D"
          _hover={{ bg: "#BFF2B7" }}
        >
          View Details
        </Box>

        {/* 右侧黑色按钮 */}
        <Box
          as="button"
          w="72px"
          h="26px"
          bg="#0D0D0D"
          borderRadius="8px"
          fontFamily="Inter, sans-serif"
          fontWeight={500}
          fontSize="14px"
          color="#FFFFFF"
          _hover={{ bg: "#262626" }}
        >
          Source
        </Box>
      </Flex>
    </Box>
  );
}

export default ProductCardShell;
