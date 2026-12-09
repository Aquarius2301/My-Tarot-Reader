import { useState } from "react";
import { App, Button, Flex, Table, Tabs, Tag, theme } from "antd";
import type { ColumnsType } from "antd/es/table";
import { PlusOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { AppTitle, EmptyView, ErrorView } from "@/components";
import {
  useDeleteAiTarotReadingCount,
  useDeleteAiTarotReadingType,
  useGetAdminAiTarotSettings,
} from "@/hooks/api";
import type {
  AdminAiTarotReadingCountItem,
  AdminAiTarotReadingTypeItem,
} from "@/types";
import { getErrorMessage } from "@/utils";
import {
  DeleteConfirmModal,
  ReadingCountFormModal,
  ReadingTypeFormModal,
} from "./components";

type CountFormState =
  | { open: false }
  | { open: true; mode: "create" }
  | { open: true; mode: "edit"; item: AdminAiTarotReadingCountItem };
type TypeFormState =
  | { open: false }
  | { open: true; mode: "create" }
  | { open: true; mode: "edit"; item: AdminAiTarotReadingTypeItem };

export default function AdminAiTarotSettingsPage() {
  const { t } = useTranslation();
  const { token } = theme.useToken();
  const { message } = App.useApp();

  const { data, isLoading, isError, refetch } = useGetAdminAiTarotSettings();
  const deleteCountMut = useDeleteAiTarotReadingCount();
  const deleteTypeMut = useDeleteAiTarotReadingType();

  const [countForm, setCountForm] = useState<CountFormState>({ open: false });
  const [typeForm, setTypeForm] = useState<TypeFormState>({ open: false });
  const [deleteCountTarget, setDeleteCountTarget] =
    useState<AdminAiTarotReadingCountItem | null>(null);
  const [deleteTypeTarget, setDeleteTypeTarget] =
    useState<AdminAiTarotReadingTypeItem | null>(null);

  const readingCounts = data?.readingCounts ?? [];
  const readingTypes = data?.readingTypes ?? [];

  const handleDeleteCount = () => {
    if (!deleteCountTarget) return;
    deleteCountMut.mutate(deleteCountTarget.id, {
      onSuccess: () => {
        message.success(t("page.admin.aiTarotSettings.readingCounts.deleteSuccess"));
        setDeleteCountTarget(null);
      },
      onError: (e) => message.error(getErrorMessage(e)),
    });
  };

  const handleDeleteType = () => {
    if (!deleteTypeTarget) return;
    deleteTypeMut.mutate(deleteTypeTarget.id, {
      onSuccess: () => {
        message.success(t("page.admin.aiTarotSettings.readingTypes.deleteSuccess"));
        setDeleteTypeTarget(null);
      },
      onError: (e) => message.error(getErrorMessage(e)),
    });
  };

  const countColumns: ColumnsType<AdminAiTarotReadingCountItem> = [
    {
      title: t("page.admin.aiTarotSettings.readingCounts.table.cardCount"),
      dataIndex: "cardCount",
      key: "cardCount",
      width: 90,
      align: "center",
    },
    {
      title: t("page.admin.aiTarotSettings.readingCounts.table.whiteCoins"),
      dataIndex: "whiteCoins",
      key: "whiteCoins",
      width: 110,
      align: "right",
    },
    {
      title: t("page.admin.aiTarotSettings.readingCounts.table.wordRange"),
      key: "wordRange",
      width: 140,
      render: (_, r) => `${r.minWords}–${r.maxWords}`,
    },
    {
      title: t("page.admin.aiTarotSettings.readingCounts.table.status"),
      dataIndex: "isEnabled",
      key: "isEnabled",
      width: 120,
      render: (v: boolean) =>
        v ? (
          <Tag color="success">
            {t("page.admin.aiTarotSettings.readingCounts.table.enabled")}
          </Tag>
        ) : (
          <Tag>{t("page.admin.aiTarotSettings.readingCounts.table.disabled")}</Tag>
        ),
    },
    {
      title: t("page.admin.aiTarotSettings.readingCounts.table.actions"),
      key: "actions",
      width: 180,
      render: (_, r) => (
        <Flex gap={8} wrap="wrap">
          <Button
            size="small"
            onClick={() => setCountForm({ open: true, mode: "edit", item: r })}
          >
            {t("page.admin.aiTarotSettings.readingCounts.editAction")}
          </Button>
          <Button size="small" danger onClick={() => setDeleteCountTarget(r)}>
            {t("page.admin.aiTarotSettings.readingCounts.deleteAction")}
          </Button>
        </Flex>
      ),
    },
  ];

  const typeColumns: ColumnsType<AdminAiTarotReadingTypeItem> = [
    { title: t("page.admin.aiTarotSettings.readingTypes.table.code"), dataIndex: "code", key: "code", width: 140 },
    { title: t("page.admin.aiTarotSettings.readingTypes.table.nameEn"), dataIndex: "nameEn", key: "nameEn" },
    { title: t("page.admin.aiTarotSettings.readingTypes.table.nameVi"), dataIndex: "nameVi", key: "nameVi" },
    {
      title: t("page.admin.aiTarotSettings.readingTypes.table.status"),
      dataIndex: "isEnabled",
      key: "isEnabled",
      width: 120,
      render: (v: boolean) =>
        v ? (
          <Tag color="success">
            {t("page.admin.aiTarotSettings.readingTypes.table.enabled")}
          </Tag>
        ) : (
          <Tag>{t("page.admin.aiTarotSettings.readingTypes.table.disabled")}</Tag>
        ),
    },
    {
      title: t("page.admin.aiTarotSettings.readingTypes.table.actions"),
      key: "actions",
      width: 180,
      render: (_, r) => (
        <Flex gap={8} wrap="wrap">
          <Button
            size="small"
            onClick={() => setTypeForm({ open: true, mode: "edit", item: r })}
          >
            {t("page.admin.aiTarotSettings.readingTypes.editAction")}
          </Button>
          <Button size="small" danger onClick={() => setDeleteTypeTarget(r)}>
            {t("page.admin.aiTarotSettings.readingTypes.deleteAction")}
          </Button>
        </Flex>
      ),
    },
  ];

  if (isError) return <ErrorView type="server" onRetry={refetch} />;

  return (
    <div>
      <AppTitle
        title={t("page.admin.aiTarotSettings.title")}
        subtitle={t("page.admin.aiTarotSettings.subtitle")}
        isLoading={isLoading}
      />

      <Tabs
        items={[
          {
            key: "readingCounts",
            label: t("page.admin.aiTarotSettings.tabs.readingCounts"),
            children: (
              <div>
                <Flex justify="flex-end" style={{ marginBottom: token.marginMD }}>
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setCountForm({ open: true, mode: "create" })}
                  >
                    {t("page.admin.aiTarotSettings.readingCounts.addButton")}
                  </Button>
                </Flex>
                {!data && isLoading ? (
                  <Table columns={countColumns} dataSource={[]} loading pagination={false} />
                ) : readingCounts.length === 0 ? (
                  <EmptyView
                    description={t("page.admin.aiTarotSettings.readingCounts.empty")}
                  />
                ) : (
                  <Table
                    rowKey="id"
                    columns={countColumns}
                    dataSource={readingCounts}
                    pagination={false}
                    scroll={{ x: "max-content" }}
                  />
                )}
              </div>
            ),
          },
          {
            key: "readingTypes",
            label: t("page.admin.aiTarotSettings.tabs.readingTypes"),
            children: (
              <div>
                <Flex justify="flex-end" style={{ marginBottom: token.marginMD }}>
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setTypeForm({ open: true, mode: "create" })}
                  >
                    {t("page.admin.aiTarotSettings.readingTypes.addButton")}
                  </Button>
                </Flex>
                {!data && isLoading ? (
                  <Table columns={typeColumns} dataSource={[]} loading pagination={false} />
                ) : readingTypes.length === 0 ? (
                  <EmptyView
                    description={t("page.admin.aiTarotSettings.readingTypes.empty")}
                  />
                ) : (
                  <Table
                    rowKey="id"
                    columns={typeColumns}
                    dataSource={readingTypes}
                    pagination={false}
                    scroll={{ x: "max-content" }}
                  />
                )}
              </div>
            ),
          },
        ]}
      />

      <ReadingCountFormModal
        open={countForm.open}
        mode={countForm.open ? countForm.mode : "create"}
        item={countForm.open && countForm.mode === "edit" ? countForm.item : null}
        onClose={() => setCountForm({ open: false })}
      />
      <ReadingTypeFormModal
        open={typeForm.open}
        mode={typeForm.open ? typeForm.mode : "create"}
        item={typeForm.open && typeForm.mode === "edit" ? typeForm.item : null}
        onClose={() => setTypeForm({ open: false })}
      />

      <DeleteConfirmModal
        open={deleteCountTarget !== null}
        loading={deleteCountMut.isPending}
        title={t("page.admin.aiTarotSettings.readingCounts.delete.title")}
        description={t("page.admin.aiTarotSettings.readingCounts.delete.description", {
          cardCount: deleteCountTarget?.cardCount ?? "",
        })}
        onCancel={() => setDeleteCountTarget(null)}
        onConfirm={handleDeleteCount}
      />
      <DeleteConfirmModal
        open={deleteTypeTarget !== null}
        loading={deleteTypeMut.isPending}
        title={t("page.admin.aiTarotSettings.readingTypes.delete.title")}
        description={t("page.admin.aiTarotSettings.readingTypes.delete.description", {
          code: deleteTypeTarget?.code ?? "",
        })}
        onCancel={() => setDeleteTypeTarget(null)}
        onConfirm={handleDeleteType}
      />
    </div>
  );
}
