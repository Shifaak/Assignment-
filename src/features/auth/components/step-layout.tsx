import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface StepLayoutProps {
  title: string;
  description?: ReactNode;
  onBack?: () => void;
  children: ReactNode;
}

export function StepLayout({ title, description, onBack, children }: StepLayoutProps) {
  return (
    <div className="flex flex-col gap-6 px-6 py-8 sm:px-12 sm:py-12">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="text-content-secondary hover:bg-surface-muted hover:text-content -ml-2 grid size-10 place-items-center rounded-sm transition-colors"
        >
          <ArrowLeft className="size-5" aria-hidden />
        </button>
      )}
      <div className="flex flex-col gap-1">
        <h2 className="text-subheading text-content font-semibold">{title}</h2>
        {description && <p className="text-body text-content-secondary">{description}</p>}
      </div>
      {children}
    </div>
  );
}
