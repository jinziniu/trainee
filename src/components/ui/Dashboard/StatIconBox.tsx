
import { Flex, Image } from "@chakra-ui/react";

type StatIconBoxProps = {
  src: string; 
  alt?: string;
  bg?: string; 
};

export function StatIconBox({
  src,
  alt = "stat-icon",
  bg = "#C9F8C1",
}: StatIconBoxProps) {
  return (
    <Flex
      w="40px" 
      h="40px" 
      borderRadius="full"
      bg={bg} 
      align="center"
      justify="center"
      gap="8px"
    >
      <Image
        src={src}
        alt={alt}
        boxSize="20px" 
        objectFit="contain"
      />
    </Flex>
  );
}
