import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Legend,
  Line,
} from "recharts";
import { Flex, Box } from "@chakra-ui/react";
import { ChartHeader } from "../ChartHead/ChartHeader";

const data = [
  { month: "Jan", earnings: 10, revenue: 20 },
  { month: "Feb", earnings: 25, revenue: 35 },
  { month: "Mar", earnings: 30, revenue: 45 },
  { month: "Apr", earnings: 28, revenue: 40 },
  { month: "May", earnings: 40, revenue: 50 },
  { month: "Jun", earnings: 35, revenue: 55 },
];

export function RevenueOverviewCard() {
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
        title="Revenue Overview"
        subtitle="+25% compared to last 30 days"
        periodLabel="This Year"
      />

      {/* ✅ 图表区域自适应 */}
      <Box w="full" flex="1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
          >
            <CartesianGrid stroke="#F3F4F6" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} dy={6} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
            <Line
              type="monotone"
              dataKey="earnings"
              stroke="#9B8AFB"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#4ADE80"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Flex>
  );
}
