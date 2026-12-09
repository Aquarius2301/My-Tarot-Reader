import { Card, Col, Row, Statistic } from "antd";
import { RobotOutlined, TeamOutlined, UserOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import type { GetTarotStatisticResult } from "@/types";

export interface AdminStatisticsSummaryProps {
  data: GetTarotStatisticResult;
}

export function AdminStatisticsSummary({ data }: AdminStatisticsSummaryProps) {
  const { t } = useTranslation();

  const items = [
    {
      key: "guest",
      label: t("page.admin.statistics.guest"),
      value: data.totalGuestTarotReadings,
      icon: <UserOutlined />,
    },
    {
      key: "registered",
      label: t("page.admin.statistics.registered"),
      value: data.totalRegisteredTarotReadings,
      icon: <TeamOutlined />,
    },
    {
      key: "ai",
      label: t("page.admin.statistics.ai"),
      value: data.totalAiTarotReadings,
      icon: <RobotOutlined />,
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      {items.map((item) => (
        <Col key={item.key} xs={24} md={8}>
          <Card>
            <Statistic
              title={item.label}
              value={item.value}
              prefix={item.icon}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
