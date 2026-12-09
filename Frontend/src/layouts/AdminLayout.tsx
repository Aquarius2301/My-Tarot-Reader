import {
  BarChartOutlined,
  HomeOutlined,
  ShoppingCartOutlined,
  SettingOutlined,
} from "@ant-design/icons";

import type { LayoutMenuItem } from "@/constants/theme.constants";
import { BaseLayout } from "@/layouts/BaseLayout";
import { WEB_URL } from "@/routes";
import { useTranslation } from "react-i18next";

type AdminLayoutProps = {
  title?: string;
  displayName?: string;
  picture?: string;
};

export function AdminLayout({
  title,
  displayName,
  picture,
}: AdminLayoutProps) {
  const { t } = useTranslation();

  const menuItems: LayoutMenuItem[] = [
    {
      key: WEB_URL.adminStatistics,
      label: t("page.admin.statistics.title"),
      icon: <BarChartOutlined />,
    },
    {
      key: WEB_URL.adminShopPackages,
      label: t("page.admin.shopPackages.title"),
      icon: <ShoppingCartOutlined />,
    },
    {
      key: WEB_URL.adminAiTarotSettings,
      label: t("page.admin.aiTarotSettings.title"),
      icon: <SettingOutlined />,
    },
    {
      key: WEB_URL.home,
      label: t("page.admin.backToSite"),
      icon: <HomeOutlined />,
    },
  ];

  return (
    <BaseLayout
      variant="admin"
      title={title ? t(title) : t("page.admin.title")}
      items={menuItems}
      displayName={displayName}
      picture={picture}
    />
  );
}
