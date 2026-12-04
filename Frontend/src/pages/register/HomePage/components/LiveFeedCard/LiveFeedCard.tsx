import { EmptyView, ErrorView } from "@/components";
import { AI_DEEP_TAROT_TOPIC_LABEL_KEYS } from "@/constants";
import { useGetLiveFeed } from "@/hooks/api";
import type { LiveFeedActivityType } from "@/types";
import { getRelativeTime } from "@/utils";
import {
  ClockCircleOutlined,
  CompassOutlined,
  EyeOutlined,
  StarOutlined,
} from "@ant-design/icons";
import { Card, Divider, Flex, List, Skeleton, Typography, theme } from "antd";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

const { Text, Title } = Typography;

type ActivityConfig = {
  icon: typeof StarOutlined;
  colorToken: "colorPrimary" | "colorSuccess" | "colorWarning";
  key: string;
};

const ACTIVITY_CONFIG: Record<LiveFeedActivityType, ActivityConfig> = {
  tarot_draw: {
    icon: StarOutlined,
    colorToken: "colorPrimary",
    key: "page.home.liveFeedDraw",
  },
  ai_tarot: {
    icon: EyeOutlined,
    colorToken: "colorSuccess",
    key: "page.home.liveFeedAiTarot",
  },
  ai_deep_tarot: {
    icon: CompassOutlined,
    colorToken: "colorWarning",
    key: "page.home.liveFeedDeepTarot",
  },
};

export function LiveFeedCard() {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();
  const { data, isLoading, isError, refetch } = useGetLiveFeed(10);
  const locale = i18n.resolvedLanguage ?? i18n.language;

  const items = useMemo(() => data?.items ?? [], [data]);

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
      <Flex align="center" gap={8}>
        <ClockCircleOutlined
          style={{ color: token.colorPrimary, fontSize: 20 }}
        />
        <Title level={4} style={{ margin: 0 }}>
          {t("page.home.liveFeedTitle")}
        </Title>
      </Flex>

      <Divider style={{ margin: 0 }} />

      {isLoading ? (
        <Skeleton active paragraph={{ rows: 4 }} title={false} />
      ) : isError ? (
        <ErrorView type="server" onRetry={refetch} />
      ) : items.length === 0 ? (
        <EmptyView description={t("page.home.liveFeedEmpty")} />
      ) : (
        <List
          dataSource={items}
          rowKey="id"
          split={false}
          renderItem={(item) => {
            const config = ACTIVITY_CONFIG[item.activityType];
            const Icon = config.icon;
            let message = t(config.key);

            if (item.activityType === "tarot_draw" && item.cardCode) {
              message = t("page.home.liveFeedDrawWithCard", {
                card: t(`tarot.meaning.${item.cardCode}.name`),
                orientation: t(
                  item.isReversed
                    ? "tarot.position.reversed"
                    : "tarot.position.upright",
                ),
              });
            } else if (
              item.activityType === "ai_deep_tarot" &&
              item.deepTopic
            ) {
              const spreadKey = AI_DEEP_TAROT_TOPIC_LABEL_KEYS[item.deepTopic];
              if (spreadKey) {
                message = t("page.home.liveFeedDeepTarotWithSpread", {
                  spread: t(spreadKey),
                });
              }
            }

            return (
              <List.Item
                style={{ paddingInline: 0, paddingBlock: token.paddingXS }}
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={token.marginSM}
                  style={{ width: "100%" }}
                >
                  <Flex
                    align="center"
                    gap={token.marginSM}
                    style={{ minWidth: 0 }}
                  >
                    <Icon
                      style={{ color: token[config.colorToken], fontSize: 16 }}
                    />
                    <Text ellipsis>{message}</Text>
                  </Flex>
                  <Text
                    type="secondary"
                    style={{ whiteSpace: "nowrap", fontSize: 12 }}
                  >
                    {getRelativeTime(item.createdAt, locale)}
                  </Text>
                </Flex>
              </List.Item>
            );
          }}
        />
      )}
    </Card>
  );
}
