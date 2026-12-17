import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

const variants = {
  primary:
    "bg-action text-content-inverse not-disabled:hover:bg-action-hover disabled:bg-action-disabled disabled:text-content-disabled",
  brand:
    "bg-brand text-content-inverse not-disabled:hover:bg-brand/90 disabled:bg-content-disabled disabled:text-content-inverse",
  danger: "bg-danger text-content-inverse not-disabled:hover:bg-danger-hover disabled:opacity-50",
  light: "bg-surface text-content not-disabled:hover:bg-surface-muted disabled:opacity-60",
  secondary:
    "border border-border bg-surface text-content not-disabled:hover:bg-surface-muted disabled:text-content-disabled",
  ghost:
    "text-content-secondary not-disabled:hover:bg-surface-muted not-disabled:hover:text-content",
  link: "h-auto rounded-none p-0 font-normal text-content-secondary underline-offset-4 not-disabled:hover:text-content not-disabled:hover:underline",
} as const;

/** Paddings, not fixed heights, match the Figma buttons. `lg` is the auth-form size. */
const sizes = {
  sm: "rounded-button px-3.5 py-2 text-compact",
  md: "rounded-button px-4.5 py-2.75 text-small",
  lg: "h-12 rounded-sm px-6 text-body",
} as const;

type StyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  fullWidth?: boolean;
  className?: string;
};

export const buttonStyles = ({
  variant = "primary",
  size = "lg",
  fullWidth,
  className,
}: StyleProps = {}) =>
  cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-150 active:scale-[0.99] disabled:cursor-not-allowed",
    variants[variant],
    variant === "link" ? "text-small" : sizes[size],
    fullWidth && "w-full",
    className,
  );

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant,
  size,
  loading,
  fullWidth,
  className,
  children,
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      // A loading button keeps its colours: it only blocks clicks and repeat submits.
      type={loading ? "button" : type}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? undefined : onClick}
      className={cn(
        buttonStyles({ variant, size, fullWidth }),
        loading && "cursor-progress",
        className,
      )}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
