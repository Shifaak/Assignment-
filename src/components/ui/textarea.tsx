import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FieldMessage } from "./field-message";

interface TextareaProps extends ComponentProps<"textarea"> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string;
  maxLength: number;
  value: string;
}

export function Textarea({
  label,
  hint,
  error,
  maxLength,
  value,
  className,
  id,
  ...props
}: TextareaProps) {
  const uid = useId();
  const textareaId = id ?? uid;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={textareaId} className="text-compact text-content font-semibold">
          {label}
        </label>
      )}
      {hint && <p className="text-note text-content-secondary">{hint}</p>}
      <div className="relative">
        <textarea
          id={textareaId}
          value={value}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          className={cn(
            "rounded-button bg-surface text-small text-content placeholder:text-placeholder focus-visible:border-action aria-[invalid=true]:border-danger min-h-24 w-full resize-none border px-3.5 pt-3 pb-8 leading-5.25 transition-colors duration-150 focus-visible:border-[1.5px] focus-visible:outline-none",
            className,
          )}
          {...props}
        />
        <span className="text-tiny text-content-muted pointer-events-none absolute right-3.5 bottom-2.5">
          {value.length} / {maxLength}
        </span>
      </div>
      <FieldMessage error={error} />
    </div>
  );
}
