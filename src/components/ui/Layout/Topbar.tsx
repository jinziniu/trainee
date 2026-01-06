import { useState } from "react";
import { Flex, Box, Text, Icon, Image, Button } from "@chakra-ui/react";
import { FiChevronDown, FiLogOut } from "react-icons/fi";
import UserIcon from "../../static/usericon.svg";
import { useAuth } from "../../../pages/AuthContext";

export function Topbar() {
  const { logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((v) => !v);
  const handleLogout = () => logout();

  return (
    <Flex
      w="full"
      h="72px"
      bg="#FFFFFF"
      borderBottom="1px solid #F0F0F0"
      justify="space-between"
      align="center"
      pt="16px"
      pb="16px"
      pl="24px"
      pr="24px"
      position="relative"
    >
      <Box />

      <Flex
        align="center"
        gap="12px"
        w="213px"
        h="39px"
        role="button"
        tabIndex={0}
        onClick={toggleMenu}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleMenu()}
      >
        <Image src={UserIcon} alt="User" boxSize="39px" borderRadius="full" />{" "}
        <Box>
          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="600"
            fontSize="16px"
            lineHeight="20px"
            color="#000000"
          >
            Jane Cooper
          </Text>
          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="400"
            fontSize="14px"
            lineHeight="17px"
            color="#7A7A7A"
          >
            janecooper@gmail.com
          </Text>
        </Box>
        <Icon as={FiChevronDown} boxSize="20px" color="#7A7A7A" aria-hidden />
      </Flex>

      {isOpen && (
        <Box
          position="absolute"
          right="24px"
          top="72px"
          bg="white"
          border="1px solid #EAEAEA"
          borderRadius="8px"
          boxShadow="md"
          p="8px"
          zIndex={10}
        >
          <Button
            onClick={handleLogout}
            variant="ghost"
            w="full"
            color="#D32F2F"
            justifyContent="flex-start"
            gap="2"
          >
            <Icon as={FiLogOut} />
            Logout
          </Button>
        </Box>
      )}
    </Flex>
  );
}
