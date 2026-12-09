import { Card, Flex, theme } from "antd";
import { useTranslation } from "react-i18next";
import { AppTitle, ErrorView } from "@/components";
import { useGetTarotStatistic } from "@/hooks/api";
import {
  AdminStatisticsBreakdown,
  AdminStatisticsSummary,
} from "./components";

export default function AdminStatisticsPage() {
  const { t } = useTranslation();
  const { token } = theme.useToken();
  const { data, isLoading, isError, refetch } = useGetTarotStatistic();

  if (isError) {
    return <ErrorView type="server" onRetry={refetch} />;
  }

  return (
    <div>
      <AppTitle
        title={t("page.admin.statistics.title")}
        subtitle={t("page.admin.statistics.subtitle")}
        isLoading={isLoading}
      />

      {isLoading || !data ? (
        <Card loading />
      ) : (
        <Flex vertical gap={token.marginLG}>
          <AdminStatisticsSummary data={data} />
          <AdminStatisticsBreakdown items={data.aiTarotBreakdown} />
        </Flex>
      )}
    </div>
  );
}
