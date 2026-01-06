import { Box } from "@chakra-ui/react";
import * as React from "react";
import SearchBar from "./SearchBar";

type TableShellProps = {
  children?: React.ReactNode;
};

export default function TableShell({ children }: TableShellProps) {
  return (
    <Box
      w="full"
      h="512px"
      borderRadius="12px"
      bg="#FFFFFF"
      p="24px"
      display="flex"
      flexDirection="column"
      gap="20px"
      boxShadow="0 1px 3px rgba(0,0,0,0.05)"
    >
      <SearchBar />

      <Box
        w="full"
        h="fit-content"
        display="flex"
        flexDirection="column"
        gap="16px"
        bg="#FFFFFF"
      >
        {children}
      </Box>
    </Box>
  );
}
