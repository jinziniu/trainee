import { ChakraProvider, defaultSystem, Box } from "@chakra-ui/react";
import {
  ColorModeButton,
  ColorModeProvider,
} from "../components/ui/color-mode";

export default function ThemeProvider({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <ChakraProvider value={defaultSystem}>
      <ColorModeProvider>
        <Box
          minH="100vh"
          p={4}
          bg={{ base: "white", _dark: "gray.900" }}
          color={{ base: "gray.800", _dark: "gray.100" }}
        >
          <Box position="fixed" top={4} right={4}>
            <ColorModeButton />
          </Box>
          {children ?? null}
        </Box>
      </ColorModeProvider>
    </ChakraProvider>
  );
}
