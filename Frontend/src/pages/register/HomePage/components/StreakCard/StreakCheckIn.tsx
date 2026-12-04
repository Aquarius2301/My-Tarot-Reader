import {
  CheckCircleFilled,
  DollarOutlined,
  FireFilled,
} from "@ant-design/icons";
import { Button, Flex, Typography, theme } from "antd";
import { useTranslation } from "react-i18next";

const { Text } = Typography;

export type StreakCheckInProps = {
  isCheckedInToday: boolean;
  isPending: boolean;
  todayReward: number;
  onCheckIn: () => void;
};

export function StreakCheckIn({
  isCheckedInToday,
  isPending,
  todayReward,
  onCheckIn,
}: StreakCheckInProps) {
  const { t } = useTranslation();
  const { token } = theme.useToken();

  if (isCheckedInToday) {
    return (
      <Flex
        align="center"
        justify="center"
        gap={8}
        style={{
          padding: `${token.paddingSM}px ${token.padding}px`,
          borderRadius: token.borderRadius,
          background: token.colorSuccessBg,
        }}
      >
        <CheckCircleFilled style={{ color: token.colorSuccessText }} />
        <Text style={{ color: token.colorSuccessText, fontWeight: 600 }}>
          {t("page.home.streakCheckedInToday")}
        </Text>
      </Flex>
    );
  }

  return (
    <Button
      block
      type="primary"
      size="large"
      icon={<FireFilled />}
      loading={isPending}
      onClick={onCheckIn}
      style={{
        height: 44,
        fontSize: 16,
        borderRadius: token.borderRadius,
        boxShadow: `0 4px 14px ${token.colorPrimary}40`,
      }}
    >
      <span
        style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
      >
        {t("page.home.streakCheckIn")}
        <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
          {todayReward}
          <DollarOutlined />
        </span>
      </span>
    </Button>
  );
}
