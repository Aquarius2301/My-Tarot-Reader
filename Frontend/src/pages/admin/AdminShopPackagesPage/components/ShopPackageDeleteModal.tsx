import { Trans } from "react-i18next";
import { ResponsiveModal } from "@/components";
import type { GetAllShopPackagesItem } from "@/types";

export interface ShopPackageDeleteModalProps {
  open: boolean;
  pkg: GetAllShopPackagesItem | null;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ShopPackageDeleteModal({
  open,
  pkg,
  loading,
  onCancel,
  onConfirm,
}: ShopPackageDeleteModalProps) {
  return (
    <ResponsiveModal
      open={open}
      onClose={onCancel}
      title={<Trans i18nKey="page.admin.shopPackages.delete.title" />}
      loading={loading}
      size="sm"
      actions={[
        {
          buttonType: "cancel",
          handle: onCancel,
        },
        {
          buttonType: "delete",
          handle: onConfirm,
          label: <Trans i18nKey="page.admin.shopPackages.delete.confirm" />,
        },
      ]}
    >
      <Trans
        i18nKey="page.admin.shopPackages.delete.description"
        values={{ code: pkg?.code ?? "" }}
        components={{ strong: <strong /> }}
      />
    </ResponsiveModal>
  );
}