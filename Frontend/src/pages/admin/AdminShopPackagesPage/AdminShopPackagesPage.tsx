import { useState } from "react";
import { App, Button, Flex, Tag, theme } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useTranslation } from "react-i18next";
import { AppTitle, EmptyView, ErrorView } from "@/components";
import {
  useDeleteShopPackage,
  useGetAdminShopPackages,
} from "@/hooks/api";
import type { GetAllShopPackagesItem } from "@/types";
import { getErrorMessage } from "@/utils";
import {
  ShopPackageDeleteModal,
  ShopPackageFormModal,
  ShopPackageTable,
} from "./components";

type FormMode =
  | { open: false }
  | { open: true; mode: "create" }
  | { open: true; mode: "edit"; pkg: GetAllShopPackagesItem };

type DeleteTarget = GetAllShopPackagesItem | null;

export default function AdminShopPackagesPage() {
  const { t } = useTranslation();
  const { token } = theme.useToken();
  const { message } = App.useApp();

  const { data, isLoading, isError, refetch } = useGetAdminShopPackages();
  const deleteMutation = useDeleteShopPackage();

  const [formState, setFormState] = useState<FormMode>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);

  const items = data?.items ?? [];

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => {
        message.success(t("page.admin.shopPackages.deleteSuccess"));
        setDeleteTarget(null);
      },
      onError: (error) => message.error(getErrorMessage(error)),
    });
  };

  const columns: ColumnsType<GetAllShopPackagesItem> = [
    {
      title: t("page.admin.shopPackages.table.code"),
      dataIndex: "code",
      key: "code",
      fixed: "left",
      width: 140,
    },
    {
      title: t("page.admin.shopPackages.table.redCoins"),
      dataIndex: "redCoins",
      key: "redCoins",
      align: "right",
      width: 120,
    },
    {
      title: t("page.admin.shopPackages.table.whiteCoins"),
      dataIndex: "whiteCoins",
      key: "whiteCoins",
      align: "right",
      width: 140,
    },
    {
      title: t("page.admin.shopPackages.table.oldPrice"),
      dataIndex: "oldPrice",
      key: "oldPrice",
      align: "right",
      width: 140,
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: t("page.admin.shopPackages.table.price"),
      dataIndex: "price",
      key: "price",
      align: "right",
      width: 140,
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: t("page.admin.shopPackages.table.status"),
      dataIndex: "isEnabled",
      key: "isEnabled",
      width: 120,
      render: (isEnabled: boolean) =>
        isEnabled ? (
          <Tag color="success">{t("page.admin.shopPackages.table.enabled")}</Tag>
        ) : (
          <Tag>{t("page.admin.shopPackages.table.disabled")}</Tag>
        ),
    },
    {
      title: t("page.admin.shopPackages.table.actions"),
      key: "actions",
      fixed: "right",
      width: 180,
      render: (_, record) => (
        <Flex gap={8} wrap="wrap">
          <Button
            size="small"
            onClick={() => setFormState({ open: true, mode: "edit", pkg: record })}
          >
            {t("page.admin.shopPackages.editAction")}
          </Button>
          <Button
            size="small"
            danger
            onClick={() => setDeleteTarget(record)}
          >
            {t("page.admin.shopPackages.deleteAction")}
          </Button>
        </Flex>
      ),
    },
  ];

  if (isError) {
    return <ErrorView type="server" onRetry={refetch} />;
  }

  return (
    <div>
      <AppTitle
        title={t("page.admin.shopPackages.title")}
        subtitle={t("page.admin.shopPackages.subtitle")}
        isLoading={isLoading}
      />
      <Flex justify="flex-end" style={{ marginBottom: token.marginMD }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setFormState({ open: true, mode: "create" })}
        >
          {t("page.admin.shopPackages.addButton")}
        </Button>
      </Flex>

      {isLoading || !data ? (
        <div style={{ marginTop: token.marginLG }}>
          <ShopPackageTable
            columns={columns}
            dataSource={[]}
            loading
          />
        </div>
      ) : items.length === 0 ? (
        <EmptyView description={t("page.admin.shopPackages.empty")} />
      ) : (
        <div style={{ marginTop: token.marginLG }}>
          <ShopPackageTable columns={columns} dataSource={items} />
        </div>
      )}

      <ShopPackageFormModal
        open={formState.open}
        mode={formState.open ? formState.mode : "create"}
        pkg={formState.open && formState.mode === "edit" ? formState.pkg : null}
        onClose={() => setFormState({ open: false })}
      />

      <ShopPackageDeleteModal
        open={deleteTarget !== null}
        pkg={deleteTarget}
        loading={deleteMutation.isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}