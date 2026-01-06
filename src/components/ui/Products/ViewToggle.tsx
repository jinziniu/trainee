// src/components/products/ViewToggle.tsx
import { HStack, Button } from "@chakra-ui/react";

export type ViewMode = "grid" | "list";

export function ViewToggle({
  mode,
  onChange,
}: {
  mode: ViewMode;
  onChange: (m: ViewMode) => void;
}) {
  const active = { bg: "white", _hover: { bg: "#BFF2B7" } };
  const inactive = { bg: "white", _hover: { bg: "#BFF2B7" } };

  return (
    <HStack gap="8px">
      <Button
        h="40px"
        w="auto"
        px="12px"
        borderRadius="8px"
        fontFamily="Inter, sans-serif"
        fontWeight={500}
        fontSize="14px"
        color="#0D0D0D"
        {...(mode === "grid" ? active : inactive)}
        onClick={() => onChange("grid")}
      >
        Grid View
      </Button>

      <Button
        h="40px"
        w="auto"
        px="12px"
        borderRadius="8px"
        fontFamily="Inter, sans-serif"
        fontWeight={500}
        fontSize="14px"
        color="#0D0D0D"
        {...(mode === "list" ? active : inactive)}
        onClick={() => onChange("list")}
      >
        List View
      </Button>
    </HStack>
  );
}
