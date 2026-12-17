"use client";

import * as Primitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const SIZES = { sm: "max-w-110", md: "max-w-140", lg: "max-w-140" } as const;

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  size?: keyof typeof SIZES;
  align?: "center" | "start";
  closable?: boolean;
  className?: string;
}

/** Figma modal: 28px padding, 18px radius, 19px title, 13px description. */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  size = "sm",
  align = "center",
  closable,
  className,
}: DialogProps) {
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="bg-overlay data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in fixed inset-0 z-50 backdrop-blur-[2px]" />
        <Primitive.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          className={cn(
            "rounded-modal bg-surface data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in fixed top-1/2 left-1/2 z-50 max-h-[92dvh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-7 shadow-lg focus:outline-none",
            SIZES[size],
            className,
          )}
        >
          <div className={cn(align === "center" && "text-center", closable && "pr-8")}>
            <Primitive.Title className="text-title text-content font-semibold">
              {title}
            </Primitive.Title>
            {description && (
              <Primitive.Description asChild>
                <div className="text-compact text-content-secondary mt-1">{description}</div>
              </Primitive.Description>
            )}
          </div>
          {closable && (
            <Primitive.Close
              aria-label="Close"
              className="text-content-secondary hover:bg-surface-muted hover:text-content absolute top-6 right-6 grid size-8 place-items-center rounded-sm transition-colors"
            >
              <X className="size-4" aria-hidden />
            </Primitive.Close>
          )}
          <div className="mt-4.5">{children}</div>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
