"use client";
import { Center } from "@chakra-ui/react";
import { AuthCard } from "../components/ui/Auth/AuthCard";
import { WelcomeSection } from "../components/ui/Auth/AuthCard";
import { FormSection } from "../components/ui/Auth/LoginForm";
import { AuthFooter } from "../components/ui/Auth/AuthFooter";

export default function LoginPage() {
  return (
    <Center bg="bg.canvas" minH="100vh">
      <AuthCard>
        {" "}
        <WelcomeSection />
        <FormSection />
        <AuthFooter />
      </AuthCard>
    </Center>
  );
}
