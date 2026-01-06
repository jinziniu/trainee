import { Box, Flex, Image, Text } from "@chakra-ui/react";

type ReadyCardProps = {
  illustration: string;
  title?: string;
  subtitle?: string;
};

export function ReadyCard({
  illustration,
  title = "Ready to get started?",
  subtitle = "Take advantage of our platform and start onboarding affiliates today!",
}: ReadyCardProps) {
  return (
    <Flex
      w="full"
      h="fixed"
      bg="white"
      border="1px solid #F0F0F0"
      borderRadius="12px"
      align="center"
      justify="flex-start"
      gap="20px"
      p="16px 24px 24px 24px"
      overflow="hidden"
    >
      <Box
        w="full"
        h="189px"
        overflow="visible"
        display="flex"
        alignItems="center"
        justifyContent="center"
        mt="-16px"
      >
        <Image
          src={illustration}
          alt="Illustration"
          w="178.63x"
          h="151.63px"
          objectFit="contain"
        />
      </Box>

      <Flex direction="column" gap="6px" w="fixed" h="hug" justify="center">
        <Text
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          fontSize="18px"
          lineHeight="150%"
          color="#0D0D0D"
        >
          {title}
        </Text>
        <Text
          fontFamily="Inter, sans-serif"
          fontWeight="400"
          fontSize="14px"
          lineHeight="150%"
          color="background: #808080;
"
        >
          {subtitle}
        </Text>
      </Flex>
    </Flex>
  );
}
