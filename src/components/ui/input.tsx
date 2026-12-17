import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FieldMessage } from "./field-message";

export interface InputProps extends ComponentProps<"input"> {
  label?: ReactNode;
  labelAction?: ReactNode;
  error?: string;
  hint?: ReactNode;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
}

export function Input({
  label,
  labelAction,
  error,
  hint,
  startAdornment,
  endAdornment,
  className,
  id,
  ...props
}: InputProps) {
  const uid = useId();
  const inputId = id ?? uid;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className="flex w-full flex-col gap-2">
      {(label || labelAction) && (
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={inputId} className="text-small text-content font-semibold">
            {label}
          </label>
          {labelAction}
        </div>
      )}
      <div className="relative">
        {startAdornment && (
          <span className="text-body text-content-secondary pointer-events-none absolute inset-y-0 left-4 flex items-center">
            {startAdornment}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            "bg-surface text-body text-content placeholder:text-content-tertiary focus-visible:border-content focus-visible:ring-content/10 disabled:bg-surface-muted disabled:text-content-disabled aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger/15 h-14 w-full rounded-sm border px-4 transition-[border-color,box-shadow] duration-150 focus-visible:ring-4 focus-visible:outline-none",
            startAdornment && "pl-14",
            endAdornment && "pr-12",
            error && "animate-shake",
            className,
          )}
          {...props}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-2 flex items-center">{endAdornment}</div>
        )}
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  );
}
