"use client";

import { Menu } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Sheet } from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { CallNotifications } from "@/features/bookings/components/call-notifications";
import { NavigationGuardProvider } from "./navigation-guard";
import { SidebarContent } from "./sidebar";

export interface DashboardUser {
  name: string;
  contact: string;
  username: string;
  firstName: string;
}

const UserContext = createContext<DashboardUser | null>(null);

export function useDashboardUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error("useDashboardUser must be used inside DashboardShell");
  return user;
}

export function DashboardShell({ user, children }: { user: DashboardUser; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <UserContext.Provider value={user}>
      <NavigationGuardProvider>
        <div className="flex min-h-dvh flex-1">
          <aside className="bg-sidebar sticky top-0 hidden h-dvh w-66.5 shrink-0 border-r lg:block">
            <SidebarContent user={user} />
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="bg-surface/90 sticky top-0 z-30 flex h-14 items-center gap-3 border-b px-4 backdrop-blur-md lg:hidden">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="hover:bg-surface-muted grid size-10 place-items-center rounded-sm"
              >
                <Menu className="size-5" aria-hidden />
              </button>
              <span className="font-semibold">{siteConfig.name}</span>
            </header>
            <Sheet
              open={menuOpen}
              onOpenChange={setMenuOpen}
              side="left"
              title="Menu"
              hideTitle
              className="bg-sidebar max-w-72"
            >
              <SidebarContent user={user} onNavigate={() => setMenuOpen(false)} />
            </Sheet>

            <main className="mx-auto w-full max-w-350 flex-1 px-4 pt-6 pb-12 sm:px-10 sm:pt-8 sm:pb-12">
              {children}
            </main>
          </div>
          <CallNotifications />
        </div>
      </NavigationGuardProvider>
    </UserContext.Provider>
  );
}
