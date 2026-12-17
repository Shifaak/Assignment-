"use client";

import * as Primitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** Short note shown on the right of a disabled option, e.g. "In use". */
  hint?: string;
}

const triggerVariants = {
  /** Grey pill, e.g. booking rules. */
  filled: "rounded-sm bg-surface-muted px-2.5 py-1.75 not-disabled:hover:bg-border",
  /** Bordered control, e.g. the time zone picker. */
  outlined: "rounded-button border bg-surface px-3.5 py-2.5 not-disabled:hover:bg-surface-subtle",
  /** Compact bordered control, e.g. the time pickers in a time range. */
  compact:
    "rounded-sm border border-border-input bg-surface px-3 py-1.75 not-disabled:hover:bg-surface-subtle",
} as const;

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[];
  /** Accessible name; the dropdowns in the design have no visible label. */
  label: string;
  variant?: keyof typeof triggerVariants;
  icon?: ReactNode;
  footer?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/** Accessible dropdown in the app's style (Radix Select), replacing native `<select>`. */
export function Select({
  value,
  onValueChange,
  options,
  label,
  variant = "filled",
  icon,
  footer,
  disabled,
  className,
}: SelectProps) {
  return (
    <Primitive.Root value={value} onValueChange={onValueChange} disabled={disabled}>
      <Primitive.Trigger
        aria-label={label}
        className={cn(
          "text-compact text-action focus-visible:outline-content data-[state=open]:outline-action inline-flex items-center gap-2 font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 data-[state=open]:outline-2",
          triggerVariants[variant],
          className,
        )}
      >
        {icon}
        <Primitive.Value />
        <Primitive.Icon className="text-content-secondary ml-auto">
          <ChevronDown className="size-3" aria-hidden />
        </Primitive.Icon>
      </Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Content
          position="popper"
          sideOffset={6}
          collisionPadding={12}
          className="bg-surface data-[state=open]:animate-dialog-in z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border shadow-lg"
        >
          <Primitive.Viewport className="max-h-60 p-1">
            {options.map((option) => (
              <Primitive.Item
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className="text-compact text-content data-disabled:text-content-disabled data-highlighted:bg-surface-muted flex h-9 cursor-pointer items-center justify-between gap-6 rounded-sm px-3 outline-none select-none data-disabled:cursor-not-allowed data-[state=checked]:font-medium"
              >
                <Primitive.ItemText>{option.label}</Primitive.ItemText>
                {option.disabled && option.hint ? (
                  <span className="text-tiny">{option.hint}</span>
                ) : (
                  <Primitive.ItemIndicator>
                    <Check className="size-4" aria-hidden />
                  </Primitive.ItemIndicator>
                )}
              </Primitive.Item>
            ))}
          </Primitive.Viewport>
          {footer && (
            <p className="text-caption text-content-tertiary border-t px-3 py-2">{footer}</p>
          )}
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
