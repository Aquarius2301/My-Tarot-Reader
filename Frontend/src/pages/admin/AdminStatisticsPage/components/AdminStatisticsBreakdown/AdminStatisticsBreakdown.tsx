import { Card, Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useTranslation } from "react-i18next";
import { EmptyView } from "@/components";
import type { GetTarotStatisticAiTarotItem } from "@/types";

const { Title } = Typography;

export interface AdminStatisticsBreakdownProps {
  items: GetTarotStatisticAiTarotItem[];
}

export function AdminStatisticsBreakdown({
  items,
}: AdminStatisticsBreakdownProps) {
  const { t } = useTranslation();

  const columns: ColumnsType<GetTarotStatisticAiTarotItem> = [
    {
      title: t("page.admin.statistics.questionType"),
      dataIndex: "questionType",
      key: "questionType",
    },
    {
      title: t("page.admin.statistics.cardCount"),
      dataIndex: "cardCount",
      key: "cardCount",
      align: "center",
      width: 120,
    },
    {
      title: t("page.admin.statistics.count"),
      dataIndex: "count",
      key: "count",
      align: "right",
      width: 120,
    },
  ];

  return (
    <Card>
      <Title level={4} style={{ marginTop: 0 }}>
        {t("page.admin.statistics.breakdownTitle")}
      </Title>
      {items.length === 0 ? (
        <EmptyView description={t("page.admin.statistics.empty")} />
      ) : (
        <Table
          rowKey={(item) => `${item.questionType}-${item.cardCount}`}
          columns={columns}
          dataSource={items}
          pagination={false}
          scroll={{ x: "max-content" }}
        />
      )}
    </Card>
  );
}
