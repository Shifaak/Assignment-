import { Suspense, type ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { requireUser } from "@/server/auth/current-user";

async function ShellLoader({ children }: { children: ReactNode }) {
  const user = await requireUser("done");
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || "Creator";

  return (
    <DashboardShell
      user={{
        name,
        firstName: user.firstName ?? "Creator",
        username: user.username ?? "creator",
        contact: user.email ?? user.phone ?? "",
      }}
    >
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<Skeleton className="m-8 h-96 flex-1 rounded-lg" />}>
      <ShellLoader>{children}</ShellLoader>
    </Suspense>
  );
}
