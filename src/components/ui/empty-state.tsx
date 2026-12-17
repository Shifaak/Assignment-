import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="animate-fade-in flex flex-col items-center gap-3 rounded-lg border border-dashed px-6 py-10 text-center">
      <span className="bg-surface-muted text-content-secondary grid size-10 place-items-center rounded-full">
        <Icon className="size-5" aria-hidden />
      </span>
      <div>
        <p className="text-small font-semibold">{title}</p>
        {description && <p className="text-small text-content-secondary mt-1">{description}</p>}
      </div>
      {action}
    </div>
  );
}
