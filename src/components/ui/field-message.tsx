import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

interface FieldMessageProps {
  id?: string;
  error?: ReactNode;
  hint?: ReactNode;
}

export function FieldMessage({ id, error, hint }: FieldMessageProps) {
  if (error) {
    return (
      <p
        id={id}
        role="alert"
        className="animate-fade-in text-caption text-danger flex items-center gap-1.5"
      >
        <TriangleAlert className="size-3.5 shrink-0" aria-hidden />
        {error}
      </p>
    );
  }
  return hint ? (
    <p id={id} className="text-caption text-content-tertiary">
      {hint}
    </p>
  ) : null;
}
