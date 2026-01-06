import { SimpleGrid, GridItem } from "@chakra-ui/react";
import { ReadyCard } from "./ChartHead/ReadyCard";
import ReadyIllustration from "../../static/Group.svg";
import { RightStatsPanel } from "./ChartHead/RightStatsPanel";
import { ChartsSection } from "./ChartHead/ChartsSection";

export function StatsSection() {
  return (
    <SimpleGrid w="full" gap="24px" columns={{ base: 1, md: 2 }}>
      <ReadyCard illustration={ReadyIllustration} />
      <RightStatsPanel />

      <GridItem colSpan={{ base: 1, md: 2 }}>
        <ChartsSection />
      </GridItem>
    </SimpleGrid>
  );
}
