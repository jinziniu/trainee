// src/components/Auth/AuthFooter.tsx
import { Text, Link } from "@chakra-ui/react";

export function AuthFooter() {
  return (
    <Text
      textAlign="center"
      fontFamily="Plus Jakarta Sans"
      fontWeight="semibold"
      fontSize="14px"
      lineHeight="20px"
      letterSpacing="1%"
      color="text"
    >
      Don't have an account?{" "}
      <Link href="/register" textDecoration="underline" color="text">
        Sign Up
      </Link>
    </Text>
  );
}

export function RegisterFooter() {
  return (
    <Text
      textAlign="center"
      fontFamily="Plus Jakarta Sans"
      fontWeight="semibold"
      fontSize="14px"
      lineHeight="20px"
      letterSpacing="1%"
      color="text"
    >
      Already have an account?{" "}
      <Link href="/login" textDecoration="underline" color="text">
        Log In
      </Link>
    </Text>
  );
}
