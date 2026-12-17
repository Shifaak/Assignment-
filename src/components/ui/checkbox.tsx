import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<ComponentProps<"input">, "type" | "children" | "size"> {
  label?: ReactNode;
  hideLabel?: boolean;
  /** `md` is 20px (lists), `sm` is 18px (forms). */
  size?: "sm" | "md";
  className?: string;
}

export function Checkbox({
  label,
  hideLabel,
  size = "md",
  className,
  disabled,
  ...props
}: CheckboxProps) {
  return (
    <label
      className={cn(
        "inline-flex items-center gap-3",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <input type="checkbox" disabled={disabled} className="peer sr-only" {...props} />
      <span
        className={cn(
          "rounded-checkbox border-content-disabled bg-surface text-content-inverse peer-checked:border-action peer-checked:bg-action peer-focus-visible:outline-content grid shrink-0 place-items-center border-[1.5px] transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-disabled:opacity-50 [&>svg]:scale-0 [&>svg]:transition-transform peer-checked:[&>svg]:scale-100",
          size === "md" ? "size-5" : "size-4.5",
        )}
      >
        <Check className={size === "md" ? "size-3.25" : "size-3"} strokeWidth={3} aria-hidden />
      </span>
      {label && <span className={cn(hideLabel && "sr-only")}>{label}</span>}
    </label>
  );
}
