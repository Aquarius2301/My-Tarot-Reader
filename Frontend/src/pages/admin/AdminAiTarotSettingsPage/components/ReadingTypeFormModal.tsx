import { useEffect } from "react";
import { App, Form, Input, Switch } from "antd";
import { useTranslation } from "react-i18next";
import { ResponsiveModal } from "@/components";
import {
  useCreateAiTarotReadingType,
  useUpdateAiTarotReadingType,
} from "@/hooks/api";
import type { AdminAiTarotReadingTypeItem } from "@/types";
import { getErrorMessage, getFormFieldErrors } from "@/utils";

type FormValues = {
  code: string;
  nameEn: string;
  nameVi: string;
  isEnabled: boolean;
};

export interface ReadingTypeFormModalProps {
  open: boolean;
  mode: "create" | "edit";
  item: AdminAiTarotReadingTypeItem | null;
  onClose: () => void;
}

export function ReadingTypeFormModal({
  open,
  mode,
  item,
  onClose,
}: ReadingTypeFormModalProps) {
  const { t } = useTranslation();
  const { message } = App.useApp();
  const [form] = Form.useForm<FormValues>();

  const createMutation = useCreateAiTarotReadingType();
  const updateMutation = useUpdateAiTarotReadingType();
  const isPending = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && item) {
      form.setFieldsValue({
        code: item.code,
        nameEn: item.nameEn,
        nameVi: item.nameVi,
        isEnabled: item.isEnabled,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({ isEnabled: true });
    }
  }, [open, mode, item, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (mode === "edit" && item) {
        updateMutation.mutate(
          { id: item.id, request: values },
          {
            onSuccess: () => {
              message.success(
                t("page.admin.aiTarotSettings.readingTypes.updateSuccess"),
              );
              onClose();
            },
            onError: (error) => {
              message.error(getErrorMessage(error));
              const fe = getFormFieldErrors<FormValues>(error);
              if (fe.length) form.setFields(fe);
            },
          },
        );
      } else {
        createMutation.mutate(values, {
          onSuccess: () => {
            message.success(
              t("page.admin.aiTarotSettings.readingTypes.createSuccess"),
            );
            onClose();
          },
          onError: (error) => {
            message.error(getErrorMessage(error));
            const fe = getFormFieldErrors<FormValues>(error);
            if (fe.length) form.setFields(fe);
          },
        });
      }
    } catch {
      // validation
    }
  };

  return (
    <ResponsiveModal
      open={open}
      onClose={onClose}
      title={
        mode === "edit"
          ? t("page.admin.aiTarotSettings.readingTypes.form.editTitle")
          : t("page.admin.aiTarotSettings.readingTypes.form.createTitle")
      }
      loading={isPending}
      actions={[
        { buttonType: "cancel", handle: onClose },
        {
          buttonType: "ok",
          handle: handleSubmit,
          label: t("page.admin.aiTarotSettings.readingTypes.form.saveButton"),
        },
      ]}
    >
      <Form form={form} layout="vertical" disabled={isPending}>
        <Form.Item
          name="code"
          label={t("page.admin.aiTarotSettings.readingTypes.form.code")}
          rules={[
            {
              required: true,
              message: t("page.admin.aiTarotSettings.readingTypes.form.codeRequired"),
            },
            {
              max: 20,
              message: t("page.admin.aiTarotSettings.readingTypes.form.codeMax"),
            },
          ]}
        >
          <Input disabled={mode === "edit"} />
        </Form.Item>
        <Form.Item
          name="nameEn"
          label={t("page.admin.aiTarotSettings.readingTypes.form.nameEn")}
          rules={[
            {
              required: true,
              message: t(
                "page.admin.aiTarotSettings.readingTypes.form.nameRequired",
              ),
            },
            {
              max: 100,
              message: t("page.admin.aiTarotSettings.readingTypes.form.nameMax"),
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="nameVi"
          label={t("page.admin.aiTarotSettings.readingTypes.form.nameVi")}
          rules={[
            {
              required: true,
              message: t(
                "page.admin.aiTarotSettings.readingTypes.form.nameRequired",
              ),
            },
            {
              max: 100,
              message: t("page.admin.aiTarotSettings.readingTypes.form.nameMax"),
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="isEnabled"
          label={t("page.admin.aiTarotSettings.readingTypes.form.isEnabled")}
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>
      </Form>
    </ResponsiveModal>
  );
}
