"use client";

import { usePathname } from "next/navigation";
import { NAV_GROUPS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { GuardedLink } from "./navigation-guard";

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-5">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-0.5">
          <p className="text-caption text-content-tertiary pt-1 pb-1.5 pl-2.5 uppercase">
            {group.label}
          </p>
          {group.items.map(({ label, href, icon: Icon, badge }) => {
            const active =
              pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
            return (
              <GuardedLink
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-body flex items-center justify-between rounded-sm border px-2.5 py-2.25 transition-colors duration-150",
                  active ? "border-border bg-surface" : "hover:bg-surface/70 border-transparent",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="text-content size-4" aria-hidden />
                  {label}
                </span>
                {badge ? (
                  <span className="bg-badge text-caption text-content-inverse grid size-4.5 place-items-center rounded-full">
                    {badge}
                  </span>
                ) : null}
              </GuardedLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
