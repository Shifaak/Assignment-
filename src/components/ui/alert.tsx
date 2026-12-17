import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  error: { icon: AlertCircle, style: "bg-danger-subtle text-danger" },
  success: { icon: CheckCircle2, style: "bg-success-subtle text-success" },
  info: { icon: Info, style: "bg-info-subtle text-content" },
} as const;

export function Alert({
  variant = "error",
  children,
  className,
}: {
  variant?: keyof typeof variants;
  children: ReactNode;
  className?: string;
}) {
  const { icon: Icon, style } = variants[variant];
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "animate-fade-in text-small flex items-start gap-2 rounded-sm p-3",
        style,
        className,
      )}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <p>{children}</p>
    </div>
  );
}
