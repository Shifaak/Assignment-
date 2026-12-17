import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { GuardedLink } from "./navigation-guard";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  back?: { href: string; label: string };
}

/** Figma page header: 24px semibold title over a 14px description. */
export function PageHeader({ title, description, actions, back }: PageHeaderProps) {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {back && (
          <GuardedLink
            href={back.href}
            className="text-compact text-content-secondary hover:text-content mb-1.5 inline-flex w-fit items-center gap-1.5 font-medium transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            {back.label}
          </GuardedLink>
        )}
        <h1 className="text-heading text-action font-semibold">{title}</h1>
        {description && <p className="text-small text-content-secondary">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </header>
  );
}
