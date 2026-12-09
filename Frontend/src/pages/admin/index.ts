import { lazy } from "react";

export const AdminStatisticsPage = lazy(() => import("./AdminStatisticsPage"));
export const AdminShopPackagesPage = lazy(
  () => import("./AdminShopPackagesPage"),
);
export const AdminAiTarotSettingsPage = lazy(
  () => import("./AdminAiTarotSettingsPage"),
);
