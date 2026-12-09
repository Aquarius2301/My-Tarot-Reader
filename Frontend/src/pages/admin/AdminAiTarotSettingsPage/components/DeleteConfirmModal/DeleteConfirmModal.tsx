import type { ReactNode } from "react";
import { ResponsiveModal } from "@/components";

export interface DeleteConfirmModalProps {
  open: boolean;
  loading: boolean;
  title: ReactNode;
  description: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  open,
  loading,
  title,
  description,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  return (
    <ResponsiveModal
      open={open}
      onClose={onCancel}
      title={title}
      loading={loading}
      size="sm"
      actions={[
        { buttonType: "cancel", handle: onCancel },
        { buttonType: "delete", handle: onConfirm },
      ]}
    >
      {description}
    </ResponsiveModal>
  );
}
