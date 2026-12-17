"use client";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

export interface UnsavedCopy {
  title: string;
  description: string;
  saveLabel: string;
  stayLabel: string;
}

interface UnsavedChangesDialogProps {
  copy: UnsavedCopy | null;
  saving: boolean;
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
}

export function UnsavedChangesDialog({
  copy,
  saving,
  onDiscard,
  onSave,
  onStay,
}: UnsavedChangesDialogProps) {
  return (
    <Dialog
      open={!!copy}
      onOpenChange={(open) => !open && !saving && onStay()}
      title={copy?.title ?? ""}
      description={copy?.description}
      align="start"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="grid w-full grid-cols-2 gap-3">
          <Button variant="secondary" onClick={onDiscard} disabled={saving}>
            Discard
          </Button>
          <Button onClick={onSave} loading={saving}>
            {copy?.saveLabel}
          </Button>
        </div>
        <Button
          variant="link"
          className="text-small text-content font-medium"
          onClick={onStay}
          disabled={saving}
        >
          {copy?.stayLabel}
        </Button>
      </div>
    </Dialog>
  );
}
