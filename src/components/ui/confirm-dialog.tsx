"use client";

import { Button } from "./button";
import { Dialog } from "./dialog";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  keepLabel: string;
  loading: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/** Two-button destructive confirmation (keep / confirm). */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  keepLabel,
  loading,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && !loading && onClose()}
      title={title}
      description={description}
      align="start"
    >
      <div className="flex justify-end gap-2.5">
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          {keepLabel}
        </Button>
        <Button variant="danger" loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
