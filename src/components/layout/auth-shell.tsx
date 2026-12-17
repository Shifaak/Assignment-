import Link from "next/link";
import type { ReactNode } from "react";
import { DismissOnEscape } from "./dismiss-on-escape";
import { LandingPreview } from "./landing-preview";

interface AuthShellProps {
  children: ReactNode;
  /** When set, clicking outside the card (or pressing Escape) goes here. */
  closeHref?: string;
}

export function AuthShell({ children, closeHref }: AuthShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-1 items-center justify-center overflow-hidden p-4">
      <div aria-hidden inert className="pointer-events-none absolute inset-0 select-none">
        <LandingPreview />
      </div>
      {closeHref ? (
        <Link
          href={closeHref}
          aria-label="Close and go back to the landing page"
          className="bg-surface/80 absolute inset-0 backdrop-blur-[2px]"
        />
      ) : (
        <div aria-hidden className="bg-surface/80 absolute inset-0 backdrop-blur-[2px]" />
      )}
      {closeHref && <DismissOnEscape href={closeHref} />}
      <main className="pointer-events-none relative flex w-full justify-center *:pointer-events-auto">
        {children}
      </main>
    </div>
  );
}
