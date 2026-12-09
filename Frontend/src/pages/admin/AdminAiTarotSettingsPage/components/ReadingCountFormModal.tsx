import { useEffect } from "react";
import { App, Form, Input, InputNumber, Switch } from "antd";
import { useTranslation } from "react-i18next";
import { ResponsiveModal } from "@/components";
import {
  useCreateAiTarotReadingCount,
  useUpdateAiTarotReadingCount,
} from "@/hooks/api";
import type { AdminAiTarotReadingCountItem } from "@/types";
import { getErrorMessage, getFormFieldErrors } from "@/utils";

type FormValues = {
  cardCount: number;
  whiteCoins: number;
  minWords: number;
  maxWords: number;
  positionsEnText: string;
  positionsViText: string;
  isEnabled: boolean;
};

function toLines(arr: string[]) {
  return arr.join("\n");
}
function fromLines(text: string) {
  return text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export interface ReadingCountFormModalProps {
  open: boolean;
  mode: "create" | "edit";
  item: AdminAiTarotReadingCountItem | null;
  onClose: () => void;
}

export function ReadingCountFormModal({
  open,
  mode,
  item,
  onClose,
}: ReadingCountFormModalProps) {
  const { t } = useTranslation();
  const { message } = App.useApp();
  const [form] = Form.useForm<FormValues>();

  const createMutation = useCreateAiTarotReadingCount();
  const updateMutation = useUpdateAiTarotReadingCount();
  const isPending = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && item) {
      form.setFieldsValue({
        cardCount: item.cardCount,
        whiteCoins: item.whiteCoins,
        minWords: item.minWords,
        maxWords: item.maxWords,
        positionsEnText: toLines(item.positionsEn),
        positionsViText: toLines(item.positionsVi),
        isEnabled: item.isEnabled,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        cardCount: 1,
        whiteCoins: 0,
        minWords: 100,
        maxWords: 500,
        positionsEnText: "",
        positionsViText: "",
        isEnabled: true,
      });
    }
  }, [open, mode, item, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const positionsEn = fromLines(values.positionsEnText);
      const positionsVi = fromLines(values.positionsViText);
      if (positionsEn.length !== values.cardCount) {
        form.setFields([
          {
            name: "positionsEnText",
            errors: [
              t("page.admin.aiTarotSettings.readingCounts.form.positionsCount", {
                cardCount: values.cardCount,
              }),
            ],
          },
        ]);
        return;
      }
      if (positionsVi.length !== values.cardCount) {
        form.setFields([
          {
            name: "positionsViText",
            errors: [
              t("page.admin.aiTarotSettings.readingCounts.form.positionsCount", {
                cardCount: values.cardCount,
              }),
            ],
          },
        ]);
        return;
      }
      const request = {
        cardCount: values.cardCount,
        whiteCoins: values.whiteCoins,
        positionsEn,
        positionsVi,
        minWords: values.minWords,
        maxWords: values.maxWords,
        isEnabled: values.isEnabled,
      };

      if (mode === "edit" && item) {
        updateMutation.mutate(
          { id: item.id, request },
          {
            onSuccess: () => {
              message.success(
                t("page.admin.aiTarotSettings.readingCounts.updateSuccess"),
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
        createMutation.mutate(request, {
          onSuccess: () => {
            message.success(
              t("page.admin.aiTarotSettings.readingCounts.createSuccess"),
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
          ? t("page.admin.aiTarotSettings.readingCounts.form.editTitle")
          : t("page.admin.aiTarotSettings.readingCounts.form.createTitle")
      }
      loading={isPending}
      size="lg"
      actions={[
        { buttonType: "cancel", handle: onClose },
        {
          buttonType: "ok",
          handle: handleSubmit,
          label: t("page.admin.aiTarotSettings.readingCounts.form.saveButton"),
        },
      ]}
    >
      <Form form={form} layout="vertical" disabled={isPending}>
        <Form.Item
          name="cardCount"
          label={t("page.admin.aiTarotSettings.readingCounts.form.cardCount")}
          rules={[
            {
              required: true,
              message: t("page.admin.aiTarotSettings.readingCounts.form.required"),
            },
            {
              type: "number",
              min: 1,
              message: t(
                "page.admin.aiTarotSettings.readingCounts.form.cardCountPositive",
              ),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={1} />
        </Form.Item>
        <Form.Item
          name="whiteCoins"
          label={t("page.admin.aiTarotSettings.readingCounts.form.whiteCoins")}
          rules={[
            {
              required: true,
              message: t("page.admin.aiTarotSettings.readingCounts.form.required"),
            },
            {
              type: "number",
              min: 0,
              message: t("page.admin.aiTarotSettings.readingCounts.form.nonNegative"),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={0} />
        </Form.Item>
        <Form.Item
          name="minWords"
          label={t("page.admin.aiTarotSettings.readingCounts.form.minWords")}
          rules={[
            {
              required: true,
              message: t("page.admin.aiTarotSettings.readingCounts.form.required"),
            },
            {
              type: "number",
              min: 1,
              message: t(
                "page.admin.aiTarotSettings.readingCounts.form.minWordsPositive",
              ),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={1} />
        </Form.Item>
        <Form.Item
          name="maxWords"
          label={t("page.admin.aiTarotSettings.readingCounts.form.maxWords")}
          rules={[
            {
              required: true,
              message: t("page.admin.aiTarotSettings.readingCounts.form.required"),
            },
            {
              validator: (_, value) => {
                const min = form.getFieldValue("minWords");
                if (typeof value === "number" && typeof min === "number" && value < min) {
                  return Promise.reject(
                    new Error(
                      t("page.admin.aiTarotSettings.readingCounts.form.maxWordsMin"),
                    ),
                  );
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={1} />
        </Form.Item>
        <Form.Item
          name="positionsEnText"
          label={t("page.admin.aiTarotSettings.readingCounts.form.positionsEn")}
          extra={t("page.admin.aiTarotSettings.readingCounts.form.positionsHint")}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
          name="positionsViText"
          label={t("page.admin.aiTarotSettings.readingCounts.form.positionsVi")}
          extra={t("page.admin.aiTarotSettings.readingCounts.form.positionsHint")}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
          name="isEnabled"
          label={t("page.admin.aiTarotSettings.readingCounts.form.isEnabled")}
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>
      </Form>
    </ResponsiveModal>
  );
}
