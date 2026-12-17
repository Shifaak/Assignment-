import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  /** Floating card used by the auth and onboarding modals. */
  elevated: "rounded-xl border bg-surface shadow-md",
  /** Flat bordered card used across the dashboard (Figma: 14px radius, no shadow). */
  outline: "rounded-card border bg-surface",
} as const;

interface CardProps extends ComponentProps<"div"> {
  variant?: keyof typeof variants;
}

export const Card = ({ variant = "elevated", className, ...props }: CardProps) => (
  <div className={cn(variants[variant], className)} {...props} />
);
