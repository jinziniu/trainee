import { TopListCard } from "./TopListCard";

import avatar1 from "../../../static/rose.svg";
import avatar2 from "../../../static/madden.svg";
import avatar3 from "../../../static/edison.svg";
import avatar4 from "../../../static/terrance.svg";
import { Flex } from "@chakra-ui/react";
import { TopAdminCard } from "../AdminCard/TopAdminCard";

const commonUsers = [
  {
    avatarSrc: avatar1,
    name: "Rose Meadows",
    rightText: "Listing #2464",
    avatarBg: "#EAFBEB",
  },
  {
    avatarSrc: avatar2,
    name: "Madden Esparza",
    rightText: "Listing #6345",
    avatarBg: "#FCEAEA",
  },
  {
    avatarSrc: avatar3,
    name: "Edison Norman",
    rightText: "Listing #9815",
    avatarBg: "#EFEAFF",
  },
  {
    avatarSrc: avatar4,
    name: "Terrance Conner",
    rightText: "Listing #9245",
    avatarBg: "#E8F0FF",
  },
];

export function DashboardBottomRow() {
  return (
    <Flex
      w="1152px" // 固定内容区宽度，和上面保持一致
      gap="24px"
      justify="flex-start"
      align="flex-start"
      flexWrap="nowrap" // 关键：不换行
    >
      <TopListCard title="Top 5 Users" users={commonUsers} />
      <TopListCard title="Top 5 Fake Sellers" users={commonUsers} />
      <TopAdminCard />
    </Flex>
  );
}
