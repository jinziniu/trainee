
import { SimpleGrid, Flex } from "@chakra-ui/react";
import { UserOverviewCard } from "../Chartcard/UserOverviewCard";
import { RevenueOverviewCard } from "../Chartcard/RevenueOverviewCard";

export function ChartsSection() {
  return (
    <SimpleGrid
      columns={2}
      gap="24px" 
      w="full" 
      h="400px" 
    >

      <Flex>
        <UserOverviewCard />
      </Flex>


      <Flex>
        <RevenueOverviewCard />
      </Flex>
    </SimpleGrid>
  );
}
