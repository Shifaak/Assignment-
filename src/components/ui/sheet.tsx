"use client";

import * as Primitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const SIDES = {
  right:
    "right-0 data-[state=open]:animate-sheet-in data-[state=closed]:animate-sheet-out rounded-bl-lg",
  left: "left-0 data-[state=open]:animate-sheet-left-in data-[state=closed]:animate-sheet-left-out",
} as const;

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  side?: keyof typeof SIDES;
  className?: string;
  hideTitle?: boolean;
  closable?: boolean;
  children: ReactNode;
}

export function Sheet({
  open,
  onOpenChange,
  title,
  side = "right",
  className,
  hideTitle,
  closable = true,
  children,
}: SheetProps) {
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="bg-overlay data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in fixed inset-0 z-50" />
        <Primitive.Content
          aria-describedby={undefined}
          className={cn(
            "bg-surface fixed inset-y-0 z-50 flex w-full max-w-125 flex-col shadow-lg focus:outline-none",
            SIDES[side],
            className,
          )}
        >
          <Primitive.Title className={cn("text-subheading font-semibold", hideTitle && "sr-only")}>
            {title}
          </Primitive.Title>
          {closable && (
            <Primitive.Close
              aria-label="Close"
              className="text-content-secondary hover:bg-surface-muted hover:text-content absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-sm transition-colors"
            >
              <X className="size-5" aria-hidden />
            </Primitive.Close>
          )}
          {children}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
