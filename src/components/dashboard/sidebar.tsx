import { ChevronRight } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { siteConfig } from "@/config/site";
import type { DashboardUser } from "./dashboard-shell";
import { SidebarNav } from "./sidebar-nav";
import { UserMenu } from "./user-menu";

/** Figma sidebar: 266px wide, 20×24 padding, 20px between groups. */
export function SidebarContent({
  user,
  onNavigate,
}: {
  user: DashboardUser;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto px-5 py-6">
      <p className="text-body text-content flex items-center gap-2 font-semibold">
        <span aria-hidden className="rounded-chip-sm bg-action size-6" />
        {siteConfig.name}
      </p>
      <div className="flex flex-col gap-2">
        <p className="text-caption text-content-tertiary pt-1 pb-1.5 uppercase">Your website</p>
        <a
          href={`https://creators.app/${user.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-surface hover:bg-surface-subtle flex h-14 items-center gap-2.5 rounded-md border px-2.75 transition-colors"
        >
          <Avatar
            initial={user.name}
            className="bg-avatar text-caption text-content-inverse [&>span]:text-content-inverse size-8"
          />
          <span className="text-compact text-content min-w-0 flex-1 truncate font-medium">
            creators.app/{user.username}
          </span>
          <ChevronRight className="text-content-secondary size-4 shrink-0" aria-hidden />
        </a>
      </div>
      <div className="flex-1">
        <SidebarNav onNavigate={onNavigate} />
      </div>
      <UserMenu user={user} />
    </div>
  );
}
