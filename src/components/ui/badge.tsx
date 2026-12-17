import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  neutral: "bg-surface-muted text-content",
  warning: "bg-warning-subtle text-warning",
  success: "bg-success-subtle text-success",
  danger: "bg-danger-subtle text-danger",
  dark: "bg-ink-soft text-ink-muted",
} as const;

export interface BadgeProps extends ComponentProps<"span"> {
  variant?: keyof typeof variants;
}

/** Figma chip: 10×4 padding, 11px medium text. */
export const Badge = ({ variant = "neutral", className, ...props }: BadgeProps) => (
  <span
    className={cn(
      "text-tiny inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium whitespace-nowrap",
      variants[variant],
      className,
    )}
    {...props}
  />
);
