import { useEffect } from "react";
import { App, Form, Input, InputNumber, Switch } from "antd";
import { useTranslation } from "react-i18next";
import { ResponsiveModal } from "@/components";
import {
  useCreateShopPackage,
  useUpdateShopPackage,
} from "@/hooks/api";
import type { GetAllShopPackagesItem } from "@/types";
import { getErrorMessage, getFormFieldErrors } from "@/utils";

type ShopPackageFormValues = {
  code: string;
  redCoins: number;
  whiteCoins: number;
  oldPrice: number;
  price: number;
  isEnabled: boolean;
};

export interface ShopPackageFormModalProps {
  open: boolean;
  mode: "create" | "edit";
  pkg: GetAllShopPackagesItem | null;
  onClose: () => void;
}

export function ShopPackageFormModal({
  open,
  mode,
  pkg,
  onClose,
}: ShopPackageFormModalProps) {
  const { t } = useTranslation();
  const { message } = App.useApp();
  const [form] = Form.useForm<ShopPackageFormValues>();

  const createMutation = useCreateShopPackage();
  const updateMutation = useUpdateShopPackage();
  const isPending = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && pkg) {
      form.setFieldsValue({
        code: pkg.code,
        redCoins: pkg.redCoins,
        whiteCoins: pkg.whiteCoins,
        oldPrice: pkg.oldPrice,
        price: pkg.price,
        isEnabled: pkg.isEnabled,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        redCoins: 0,
        whiteCoins: 0,
        oldPrice: 0,
        price: 0,
        isEnabled: true,
      });
    }
  }, [open, mode, pkg, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const request = {
        code: values.code,
        redCoins: values.redCoins,
        whiteCoins: values.whiteCoins,
        oldPrice: values.oldPrice,
        price: values.price,
        isEnabled: values.isEnabled,
      };

      if (mode === "edit" && pkg) {
        updateMutation.mutate(
          { id: pkg.id, request },
          {
            onSuccess: () => {
              message.success(t("page.admin.shopPackages.updateSuccess"));
              onClose();
            },
            onError: (error) => {
              message.error(getErrorMessage(error));
              const fieldErrors = getFormFieldErrors<ShopPackageFormValues>(error);
              if (fieldErrors.length) form.setFields(fieldErrors);
            },
          },
        );
      } else {
        createMutation.mutate(request, {
          onSuccess: () => {
            message.success(t("page.admin.shopPackages.createSuccess"));
            onClose();
          },
          onError: (error) => {
            message.error(getErrorMessage(error));
            const fieldErrors = getFormFieldErrors<ShopPackageFormValues>(error);
            if (fieldErrors.length) form.setFields(fieldErrors);
          },
        });
      }
    } catch {
      // validation error, ignore
    }
  };

  const title =
    mode === "edit"
      ? t("page.admin.shopPackages.form.editTitle")
      : t("page.admin.shopPackages.form.createTitle");

  return (
    <ResponsiveModal
      open={open}
      onClose={onClose}
      title={title}
      loading={isPending}
      actions={[
        {
          buttonType: "cancel",
          handle: onClose,
        },
        {
          buttonType: "ok",
          handle: handleSubmit,
          label: t("page.admin.shopPackages.form.saveButton"),
        },
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        disabled={isPending}
        initialValues={{
          redCoins: 0,
          whiteCoins: 0,
          oldPrice: 0,
          price: 0,
          isEnabled: true,
        }}
      >
        <Form.Item
          name="code"
          label={t("page.admin.shopPackages.form.code")}
          rules={[
            {
              required: true,
              message: t("page.admin.shopPackages.form.codeRequired"),
            },
            {
              max: 50,
              message: t("page.admin.shopPackages.form.codeMax"),
            },
          ]}
        >
          <Input disabled={mode === "edit"} />
        </Form.Item>

        <Form.Item
          name="redCoins"
          label={t("page.admin.shopPackages.form.redCoins")}
          rules={[
            {
              required: true,
              message: t("page.admin.shopPackages.form.required"),
            },
            {
              type: "number",
              min: 0,
              message: t("page.admin.shopPackages.form.nonNegative"),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={0} />
        </Form.Item>

        <Form.Item
          name="whiteCoins"
          label={t("page.admin.shopPackages.form.whiteCoins")}
          rules={[
            {
              required: true,
              message: t("page.admin.shopPackages.form.required"),
            },
            {
              type: "number",
              min: 0,
              message: t("page.admin.shopPackages.form.nonNegative"),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={0} />
        </Form.Item>

        <Form.Item
          name="oldPrice"
          label={t("page.admin.shopPackages.form.oldPrice")}
          rules={[
            {
              required: true,
              message: t("page.admin.shopPackages.form.required"),
            },
            {
              type: "number",
              min: 0,
              message: t("page.admin.shopPackages.form.nonNegative"),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={0} />
        </Form.Item>

        <Form.Item
          name="price"
          label={t("page.admin.shopPackages.form.price")}
          rules={[
            {
              required: true,
              message: t("page.admin.shopPackages.form.required"),
            },
            {
              type: "number",
              min: 1,
              message: t("page.admin.shopPackages.form.pricePositive"),
            },
          ]}
        >
          <InputNumber style={{ width: "100%" }} min={1} />
        </Form.Item>

        <Form.Item
          name="isEnabled"
          label={t("page.admin.shopPackages.form.isEnabled")}
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>
      </Form>
    </ResponsiveModal>
  );
}