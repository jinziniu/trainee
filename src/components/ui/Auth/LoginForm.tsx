// src/components/Auth/FormSection.tsx
"use client";
import { useState } from "react";
import { Box, Input, Stack, Text, IconButton, Button } from "@chakra-ui/react";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../../pages/AuthContext";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FormSection() {
  const { login } = useAuth();
  const navigate = useNavigate(); // ✅ 登录后跳转

  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [touched, setTouched] = useState({ email: false, password: false });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const validate = (vals: { email: string; password: string }) => {
    const errs: typeof errors = {};
    if (!emailRegex.test(vals.email))
      errs.email = "Please enter a valid email address.";
    if (!vals.password) errs.password = "Password is required.";
    return errs;
  };

  const handleBlur = (field: "email" | "password") => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate({ email, password }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({ email: true, password: true });
    const next = validate({ email, password });
    setErrors(next);

    if (Object.keys(next).length === 0) {
      try {
        login(email, password);
        navigate("/dashboard");
      } catch (err: any) {
        alert(err.message);
      } // ✅ 跳转
    }
  };

  const emailInvalid = touched.email && !!errors.email;
  const pwInvalid = touched.password && !!errors.password;

  return (
    <form onSubmit={handleSubmit}>
      <Stack w="full" gap="6">
        {/* Email */}
        <Box>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={handleBlur("email")}
            h="45px"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="12px"
            fontSize="14px"
            _placeholder={{ color: "text.muted" }}
            aria-invalid={emailInvalid}
            aria-describedby={emailInvalid ? "email-error" : undefined}
            borderColor={emailInvalid ? "red.500" : undefined}
            _focus={{
              outline: "none",
              ring: "2px",
              ringColor: emailInvalid ? "red.200" : "gray.200",
            }}
          />
          {emailInvalid && (
            <Text id="email-error" mt="1" fontSize="12px" color="red.500">
              {errors.email}
            </Text>
          )}
        </Box>

        <Box position="relative">
          <Input
            type={show ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={handleBlur("password")}
            h="45px"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="12px"
            pr="44px"
            fontSize="14px"
            _placeholder={{ color: "text.muted" }}
            aria-invalid={pwInvalid}
            aria-describedby={pwInvalid ? "password-error" : undefined}
            borderColor={pwInvalid ? "red.500" : undefined}
            _focus={{
              outline: "none",
              ring: "2px",
              ringColor: pwInvalid ? "red.200" : "gray.200",
            }}
          />
          <IconButton
            aria-label="toggle password visibility"
            variant="ghost"
            size="sm"
            onClick={() => setShow((v) => !v)}
            position="absolute"
            top="50%"
            right="8px"
            transform="translateY(-50%)"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </IconButton>

          {pwInvalid && (
            <Text id="password-error" mt="1" fontSize="12px" color="red.500">
              {errors.password}
            </Text>
          )}
        </Box>

        <Button
          type="submit"
          w="full"
          h="40px"
          borderRadius="md"
          px="12px"
          colorPalette="green"
          variant="surface"
          color="text"
          boxShadow="buttonSm"
        >
          Login
        </Button>
      </Stack>
    </form>
  );
}
