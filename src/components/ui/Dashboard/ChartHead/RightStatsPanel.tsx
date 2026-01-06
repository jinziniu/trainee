import { SimpleGrid } from "@chakra-ui/react";
import { MiniStatCard } from "../Chartcard/MiniStatCard";
import euroIcon from "../../../static/money.svg";
import revenue from "../../../static/Revenue.svg";
import closed from "../../../static/Closed Offers.svg";
import total from "../../../static/Total Affiliates.svg";

export function RightStatsPanel() {
  return (
    <SimpleGrid columns={2} gap="16px" w="full">
      <MiniStatCard
        iconSrc={euroIcon}
        value="€500.000"
        label="Yearly Earnings"
        change="+20%"
      />
      <MiniStatCard
        iconSrc={revenue}
        value="€800.000"
        label=" Revenue"
        change="+33%"
      />
      <MiniStatCard
        iconSrc={closed}
        value="52"
        label="Closed Offers"
        change="+20%"
      />
      <MiniStatCard
        iconSrc={total}
        value="125"
        label="Total Affiliates"
        change="+20%"
      />
    </SimpleGrid>
  );
}
