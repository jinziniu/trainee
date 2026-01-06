
import { Box, Input, Image } from "@chakra-ui/react";
import searchIcon from "../../static/search-sm.svg"; 

type SearchBarProps = {
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  width?: string | number;
  height?: string | number;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search by name or email",
  width = "400px",
  height = "48px",
}: SearchBarProps) {
  return (
    <Box position="relative" w={width} h={height}>
      <Input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        h={height}
        w="100%"
        pl="44px"
        pr="12px"
        fontFamily="Inter"
        fontSize="14px"
        fontWeight="400"
        lineHeight="150%"
        border="1px solid #E2E8F0"
        borderRadius="8px"
        _placeholder={{ color: "gray.400" }}
        borderColor="#3182CE"
        bg="#FFFFFF"
      />

    
      <Image
        src={searchIcon}
        alt="Search"
        position="absolute"
        left="12px"
        top="50%"
        transform="translateY(-50%)"
        w="24px"
        h="24px"
        zIndex={1} 
        pointerEvents="none"
      />
    </Box>
  );
}
