import { ErrorView } from "@/components";
import { useCheckIn, useGetStreak } from "@/hooks/api";
import { getDaysUntilNextMonthInVietnam, getErrorMessage } from "@/utils";
import {
  CloseCircleFilled,
  FireFilled,
  GiftFilled,
  SafetyCertificateFilled,
  TrophyFilled,
} from "@ant-design/icons";
import {
  App,
  Card,
  Divider,
  Flex,
  Tooltip,
  Typography,
  theme,
} from "antd";
import { useTranslation } from "react-i18next";
import { StreakCheckIn } from "./StreakCheckIn";
import { StreakCycle } from "./StreakCycle";
import { StreakStat } from "./StreakStat";

const { Title } = Typography;

export function StreakCard() {
  const { t } = useTranslation();
  const { token } = theme.useToken();
  const { message } = App.useApp();

  const { data, isLoading, refetch } = useGetStreak();
  const { mutate, isPending } = useCheckIn();

  if (isLoading) {
    return <Card loading style={{ height: "100%" }} />;
  }

  if (data === undefined) {
    return (
      <Card style={{ height: "100%" }}>
        <ErrorView type="server" onRetry={refetch} />
      </Card>
    );
  }

  const {
    cycleDay,
    cycleLength,
    currentStreak,
    longestStreak,
    nextReward,
    todayReward,
    isCheckedInToday,
    isSaverUsed,
  } = data;

  const SaverIcon = isSaverUsed
    ? CloseCircleFilled
    : SafetyCertificateFilled;

  const saverTooltip = isSaverUsed
    ? `${t("page.home.streakSaverUsed")} · ${t(
        "page.home.streakSaverResetIn",
        { days: getDaysUntilNextMonthInVietnam() },
      )}`
    : `${t("page.home.streakSaverAvailable")} · ${t(
        "page.home.streakSaverDescription",
      )}`;

  const handleCheckIn = () => {
    mutate(undefined, {
      onSuccess: () => message.success(t("page.home.streakCheckInSuccess")),
      onError: (error) => message.error(getErrorMessage(error)),
    });
  };

  return (
    <Card
      style={{ height: "100%" }}
      styles={{
        body: {
          display: "flex",
          flexDirection: "column",
          gap: token.marginMD,
          height: "100%",
        },
      }}
    >
      <Flex align="center" justify="space-between" gap={token.marginSM}>
        <Flex align="center" gap={8}>
          <FireFilled style={{ color: token.colorPrimary, fontSize: 20 }} />
          <Title level={4} style={{ margin: 0 }}>
            {t("page.home.streakTitle")}
          </Title>
        </Flex>
        <Tooltip title={saverTooltip}>
          <SaverIcon
            style={{
              color: isSaverUsed ? token.colorError : token.colorSuccess,
              fontSize: 22,
              cursor: "help",
            }}
          />
        </Tooltip>
      </Flex>

      <Divider style={{ margin: 0 }} />

      <Flex align="center" gap={token.marginLG} style={{ flex: 1 }}>
        <StreakCycle cycleDay={cycleDay} cycleLength={cycleLength} />

        <Flex
          vertical
          justify="center"
          gap={token.marginSM}
          style={{ flex: 1, minWidth: 0 }}
        >
          <StreakStat
            icon={
              <FireFilled
                style={{ color: token.colorPrimary, fontSize: 12 }}
              />
            }
            label={t("page.home.streakCurrentStreak")}
            value={currentStreak}
            unit={t("page.home.streakDays")}
          />
          <StreakStat
            icon={
              <TrophyFilled
                style={{ color: token.colorWarning, fontSize: 12 }}
              />
            }
            label={t("page.home.streakLongestStreak")}
            value={longestStreak}
            unit={t("page.home.streakDays")}
          />
          <StreakStat
            icon={
              <GiftFilled
                style={{ color: token.colorSuccess, fontSize: 12 }}
              />
            }
            label={t("page.home.streakNextReward")}
            value={nextReward}
            unit={t("page.home.streakCoins")}
          />
        </Flex>
      </Flex>

      <div style={{ marginTop: "auto" }}>
        <StreakCheckIn
          isCheckedInToday={isCheckedInToday}
          isPending={isPending}
          todayReward={todayReward}
          onCheckIn={handleCheckIn}
        />
      </div>
    </Card>
  );
}
