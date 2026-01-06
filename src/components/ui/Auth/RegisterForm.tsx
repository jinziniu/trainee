// src/components/Auth/RegisterForm.tsx
"use client";
import { useState } from "react";
import { Box, Input, Stack, Text, Button, IconButton } from "@chakra-ui/react";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../../pages/AuthContext";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// 生日需年满 18 岁
function isAdult(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age >= 18;
}

// 校验规则（zod）
const schema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
  phone: z
    .string()
    .min(1, "Phone number is required.")
    .regex(/^\+?\d{7,15}$/, "Please enter a valid phone number."),
  dob: z
    .string()
    .min(1, "Date of birth is required.")
    .refine(isAdult, { message: "You must be at least 18 years old." }),
});

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await registerUser(
        data.name,
        data.email,
        data.password,
        data.phone,
        data.dob
      );
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack w="full" gap="6">
        {/* Full Name */}
        <Box>
          <Input
            h="auto"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="12px"
            fontSize="14px"
            lineHeight="1.5"
            placeholder="Full Name"
            _placeholder={{ color: "text.muted" }}
            {...register("name")}
            borderColor={
              touchedFields.name && errors.name ? "red.500" : undefined
            }
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <Text id="name-error" mt="1" fontSize="12px" color="red.500">
              {errors.name.message}
            </Text>
          )}
        </Box>

        {/* Email */}
        <Box>
          <Input
            type="email"
            placeholder="Email"
            h="auto"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="12px"
            fontSize="14px"
            _placeholder={{ color: "text.muted" }}
            {...register("email")}
            borderColor={
              touchedFields.email && errors.email ? "red.500" : undefined
            }
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <Text id="email-error" mt="1" fontSize="12px" color="red.500">
              {errors.email.message}
            </Text>
          )}
        </Box>

        {/* Password + 右侧小眼睛 */}
        <Box position="relative">
          <Input
            type={show ? "text" : "password"}
            placeholder="Password"
            h="auto"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="12px"
            pr="44px"
            fontSize="14px"
            _placeholder={{ color: "text.muted" }}
            {...register("password")}
            borderColor={
              touchedFields.password && errors.password ? "red.500" : undefined
            }
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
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
          {errors.password && (
            <Text id="password-error" mt="1" fontSize="12px" color="red.500">
              {errors.password.message}
            </Text>
          )}
        </Box>

        {/* Phone Number */}
        <Box>
          <Input
            type="tel"
            h="44px"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="0"
            fontSize="14px"
            lineHeight="1.5"
            placeholder="Phone Number"
            _placeholder={{ color: "text.muted" }}
            {...register("phone")}
            borderColor={
              touchedFields.phone && errors.phone ? "red.500" : undefined
            }
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <Text id="phone-error" mt="1" fontSize="12px" color="red.500">
              {errors.phone.message}
            </Text>
          )}
        </Box>

        {/* Date Of Birth */}
        <Box>
          <Input
            type="date"
            h="auto"
            borderRadius="md"
            borderWidth="1px"
            px="16px"
            py="12px"
            fontSize="14px"
            lineHeight="1.5"
            placeholder="Date Of Birth"
            _placeholder={{ color: "text.muted" }}
            {...register("dob")}
            borderColor={
              touchedFields.dob && errors.dob ? "red.500" : undefined
            }
            aria-invalid={!!errors.dob}
            aria-describedby={errors.dob ? "dob-error" : undefined}
          />
          {errors.dob && (
            <Text id="dob-error" mt="1" fontSize="12px" color="red.500">
              {errors.dob.message}
            </Text>
          )}
        </Box>

        {/* Register 按钮 */}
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
          loading={isSubmitting}
        >
          Register
        </Button>
      </Stack>
    </form>
  );
}
