"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { FieldMessage } from "./field-message";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: string;
  disabled?: boolean;
}

export function OtpInput({ value, onChange, length = 6, error, disabled }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => refs.current[Math.min(Math.max(i, 0), length - 1)]?.focus();

  const fill = (start: number, chars: string) => {
    onChange((value.slice(0, start) + chars + value.slice(start + chars.length)).slice(0, length));
    focus(start + chars.length);
  };

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const idx = value[i] ? i : i - 1;
      if (idx < 0) return;
      onChange(value.slice(0, idx) + value.slice(idx + 1));
      focus(idx);
    } else if (e.key === "ArrowLeft") focus(i - 1);
    else if (e.key === "ArrowRight") focus(i + 1);
  };

  const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "");
    if (digits) fill(i, digits);
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        role="group"
        aria-label="Verification code"
        className={cn("flex justify-between gap-2", error && "animate-shake")}
      >
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => void (refs.current[i] = el)}
            value={value[i] ?? ""}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              if (digits) fill(i, digits);
            }}
            onKeyDown={(e) => onKeyDown(i, e)}
            onPaste={(e) => onPaste(i, e)}
            onFocus={(e) => e.target.select()}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1}`}
            aria-invalid={error ? true : undefined}
            disabled={disabled}
            maxLength={length}
            className="bg-surface text-body text-content focus-visible:border-content focus-visible:ring-content/10 aria-[invalid=true]:border-danger h-14 w-full max-w-14 min-w-0 rounded-sm border text-center font-semibold transition-[border-color,box-shadow] duration-150 focus-visible:ring-4 focus-visible:outline-none"
          />
        ))}
      </div>
      <FieldMessage error={error} />
    </div>
  );
}
