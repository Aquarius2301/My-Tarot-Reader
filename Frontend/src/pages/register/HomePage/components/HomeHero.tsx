import { WEB_URL } from "@/routes";
import { Button, Card, Flex, Grid, Space, theme } from "antd";
import { ReadOutlined } from "@ant-design/icons";
import Text from "antd/es/typography/Text";
import Title from "antd/es/typography/Title";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export function HomeHero() {
  const { token } = theme.useToken();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const screens = Grid.useBreakpoint();
  const isMobile = screens.lg === false;

  return (
    <Card
      style={{ height: "100%", padding: isMobile ? token.padding : token.paddingLG }}
    >
      <Flex
        vertical
        align="flex-start"
        justify="center"
        style={{ minHeight: isMobile ? 0 : 280 }}
      >
        <Title level={2} style={{ marginBottom: 8 }}>
          {t("page.home.heroTitle")}
        </Title>
        <Title
          level={3}
          style={{
            color: token.colorPrimary,
            marginTop: 0,
            marginBottom: token.marginMD,
          }}
        >
          {t("page.home.heroTitleHighlight")}
        </Title>
        <Text
          style={{
            marginBottom: 8,
            color: token.colorText,
            opacity: 0.8,
          }}
        >
          {t("page.home.heroDescription")}
        </Text>
        <Text
          style={{
            marginBottom: token.marginLG,
            color: token.colorText,
            opacity: 0.8,
          }}
        >
          {t("page.home.heroDescription2")}
        </Text>

        <Space size="middle" wrap>
          <Button
            onClick={() => {
              navigate(WEB_URL.tarot);
            }}
            type="primary"
            size="large"
            icon={<ReadOutlined />}
          >
            {t("page.home.heroDrawCard")}
          </Button>
        </Space>
      </Flex>
    </Card>
  );
}
