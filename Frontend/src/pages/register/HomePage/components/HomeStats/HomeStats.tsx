import { Coin, ErrorView } from "@/components";
import { useGetAllReading, useGetCurrentUser } from "@/hooks/api";
import { convertISOToDate } from "@/utils";
import {
  CalendarOutlined,
  GiftOutlined,
  ReadOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { Card, Flex, Grid, Typography, theme } from "antd";
import { useTranslation } from "react-i18next";
import { HomeStat } from "./HomeStat";

const { Title } = Typography;

const HOME_STATS_READING_PARAMS = { page: 1, pageSize: 1 } as const;

export function HomeStats() {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();
  const screens = Grid.useBreakpoint();

  const { data: currentUser } = useGetCurrentUser();
  const { data: readings, isLoading, refetch } = useGetAllReading(
    HOME_STATS_READING_PARAMS,
  );

  if (isLoading) {
    return <Card loading style={{ marginBottom: 16 }} />;
  }

  if (readings === undefined) {
    return (
      <Card style={{ marginBottom: 16 }}>
        <ErrorView type="server" onRetry={refetch} />
      </Card>
    );
  }

  const lastDraw = readings.items[0];
  const lastDrawDate = lastDraw
    ? convertISOToDate(lastDraw.createdAt, i18n.language).date
    : t("page.home.statsNoDraw");
  const columns = screens.xl ? 4 : screens.md ? 2 : 1;

  return (
    <Card style={{ marginBottom: 16 }}>
      <Flex vertical gap={token.marginMD}>
        <Title level={4} style={{ margin: 0 }}>
          {t("page.home.statsTitle")}
        </Title>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gap: token.marginSM,
          }}
        >
          <HomeStat
            icon={<WalletOutlined />}
            label={t("page.home.statsWhiteCoins")}
            value={
              <Coin
                type="white"
                number={currentUser?.whiteCoin ?? 0}
                isTooltip={false}
              />
            }
          />
          <HomeStat
            icon={<GiftOutlined />}
            label={t("page.home.statsRedCoins")}
            value={
              <Coin
                type="red"
                number={currentUser?.redCoin ?? 0}
                isTooltip={false}
              />
            }
          />
          <HomeStat
            icon={<ReadOutlined />}
            label={t("page.home.statsTotalDraws")}
            value={readings.totalItems}
          />
          <HomeStat
            icon={<CalendarOutlined />}
            label={t("page.home.statsLastDraw")}
            value={lastDrawDate}
          />
        </div>
      </Flex>
    </Card>
  );
}
