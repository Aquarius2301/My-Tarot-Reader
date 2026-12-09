import { Navigate } from "react-router-dom";
import { AppLoading } from "@/components";
import { useGetCurrentUser } from "@/hooks/api";
import { useRouteTitle } from "@/hooks/custom/useRouteTitle";
import { AdminLayout } from "@/layouts";
import { adminRoutes, WEB_URL } from "./url.routes";

export default function AdminRoute() {
  const { data, isLoading } = useGetCurrentUser();
  const title = useRouteTitle(adminRoutes);

  if (isLoading) {
    return <AppLoading />;
  }

  if (!data) {
    return <Navigate to={WEB_URL.guestHome} replace />;
  }

  if (data.role !== "admin") {
    return <Navigate to={WEB_URL.home} replace />;
  }

  return (
    <AdminLayout
      title={title}
      displayName={data.fullName}
      picture={data.picture}
    />
  );
}
