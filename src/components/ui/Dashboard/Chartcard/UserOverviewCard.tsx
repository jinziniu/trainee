import { MiniStatCard } from "./MiniStatCard";
import euroIcon from "../../../static/money.svg";
import closed from "../../../static/Closed Offers.svg";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Flex, Box } from "@chakra-ui/react";
import { ChartHeader } from "../ChartHead/ChartHeader";

const data = [
  { day: "12 Aug", users: 120 },
  { day: "13 Aug", users: 300 },
  { day: "14 Aug", users: 398 },
  { day: "15 Aug", users: 180 },
  { day: "16 Aug", users: 250 },
  { day: "17 Aug", users: 320 },
  { day: "18 Aug", users: 360 },
];

export function UserOverviewCard() {
  return (
    <Flex
      w="full"
      h="fixed"
      direction="column"
      gap="20px"
      pt="16px"
      pr="24px"
      pb="24px"
      pl="24px"
      bg="white"
      borderRadius="12px"
      border="1px solid #F0F0F0"
      boxShadow="0 1px 2px rgba(16,24,40,0.04)"
    >
      <ChartHeader
        title="User Overview"
        subtitle="+25% compared to last 30 days"
        periodLabel="This Week"
      />

      {/* ✅ 图表区域不写死宽度 */}
      <Box w="full" flex="1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#F3F4F6" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} dy={6} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar
              dataKey="users"
              fill="#C9F8C1"
              radius={[6, 6, 0, 0]}
              barSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>

      {/* ✅ 底部统计区域也改成自适应 */}
      <Flex w="full" h="79px" gap="16px">
        <MiniStatCard
          iconSrc={euroIcon}
          value="€200.00"
          change="+85%"
          label="Earnings"
        />
        <MiniStatCard
          iconSrc={closed}
          value="52"
          change="+25%"
          label="Closed Offers"
        />
      </Flex>
    </Flex>
  );
}
