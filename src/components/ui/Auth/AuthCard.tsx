"use client";
import { Box, Stack, type BoxProps } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { Heading } from "@chakra-ui/react";

export interface AuthCardProps extends Omit<BoxProps, "children"> {
  /** 外层尺寸（Figma: 608×394） */
  outerW?: string | number;
  outerH?: string | number;
  /** 外层内边距（Figma: 32px => p=8） */
  outerPadding?: string | number;
  /** 外层圆角/阴影（Figma: 16px / md） */
  radius?: string | number;
  shadow?: string;

  innerW?: string | number;
  innerH?: string | number;

  innerGap?: string | number;

  centerInner?: boolean;
  children?: React.ReactNode;
}

export function AuthCard({
  // ❌ 不要再默认写死 608×394
  outerW = "608px",
  // outerH = "394px",
  outerH = "auto", // ✅ 让外层高度跟内容走
  outerPadding = 8,
  radius = "16px",
  shadow = "md",

  // innerW = "544px",
  innerW = "full", // ✅ 内层宽度吃满卡片
  // innerH = "330px",
  innerH = "auto", // ✅ 内层高度也自适应
  innerGap = 10,
  centerInner = true,

  children,
  ...rest
}: AuthCardProps) {
  return (
    <Box
      w={outerW}
      h={outerH} // 这里现在是 auto
      bg="bg.surface"
      borderRadius={radius}
      p={outerPadding}
      boxShadow={shadow}
      {...rest}
    >
      <Stack
        w={innerW} // full
        h={innerH} // auto
        gap={innerGap}
        mx={centerInner ? "auto" : undefined}
      >
        {children}
      </Stack>
    </Box>
  );
}

export function WelcomeSection() {
  return (
    <Stack
      as="header" // 只是语义容器（div），不是 h*
      w="full"
      gap="3" // 12px
      textAlign="center"
    >
      {/* 唯一的页面主标题 */}
      <Heading
        as="h1"
        fontFamily="heading"
        fontWeight="semibold"
        fontSize="24px"
        lineHeight="32px"
        letterSpacing="-0.01em"
        color="text.DEFAULT"
      >
        Welcome
      </Heading>

      {/* 副标题是一段文本，不是 Heading */}
      <Text
        as="p"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="medium"
        fontSize="16px"
        lineHeight="24px"
        letterSpacing="0.01em"
        color="gray.500"
      >
        Great to see you! Please enter your account details.
      </Text>
    </Stack>
  );
}

export function RegisterwelcomeSection() {
  return (
    <Stack
      as="header" // 只是语义容器（div），不是 h*
      w="full"
      gap="3" // 12px
      textAlign="center"
    >
      {/* 唯一的页面主标题 */}
      <Heading
        as="h1"
        fontFamily="heading"
        fontWeight="semibold"
        fontSize="24px"
        lineHeight="32px"
        letterSpacing="-0.01em"
        color="text.DEFAULT"
      >
        Sign up!
      </Heading>

      {/* 副标题是一段文本，不是 Heading */}
      <Text
        as="p"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="medium"
        fontSize="16px"
        lineHeight="24px"
        letterSpacing="0.01em"
        color="gray.500"
      >
        Register to our service to be able to invite clients!
      </Text>
    </Stack>
  );
}
