import { Center, Stack } from "@chakra-ui/react";

import { RegisterFooter } from "../components/ui/Auth/AuthFooter";
import {
  AuthCard,
  RegisterwelcomeSection,
} from "../components/ui/Auth/AuthCard";
import { RegisterForm } from "../components/ui/Auth/RegisterForm";

export default function RegisterPage() {
  return (
    <Center bg="#F7F8FA" minH="100vh" px="16px">
      <AuthCard>
        <Stack gap="6" align="stretch">
          <RegisterwelcomeSection />
          <RegisterForm />
          <RegisterFooter />
        </Stack>
      </AuthCard>
    </Center>
  );
}
