import type { ReactNode } from "react";

/** Figma section head: 11px semibold, 0.6px tracking, count badge. */
export const SectionHeading = ({
  id,
  count,
  children,
}: {
  id?: string;
  count?: number;
  children: ReactNode;
}) => (
  <h2
    id={id}
    className="text-tiny text-content-secondary tracking-label flex items-center gap-2 font-semibold uppercase"
  >
    {children}
    {count !== undefined && (
      <span className="bg-surface-muted text-tiny text-action rounded-full px-1.75 py-0.5 font-semibold tracking-normal">
        {count}
      </span>
    )}
  </h2>
);
