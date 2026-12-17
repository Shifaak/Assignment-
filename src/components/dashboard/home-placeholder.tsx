"use client";

import { useSyncExternalStore } from "react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardUser } from "./dashboard-shell";

const greetingFor = (hour: number) =>
  hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

const subscribeNever = () => () => {};

export function HomePlaceholder() {
  const { firstName } = useDashboardUser();
  const greeting = useSyncExternalStore(
    subscribeNever,
    () => greetingFor(new Date().getHours()),
    () => "Hello",
  );

  return (
    <>
      <PageHeader
        title={`${greeting}, ${firstName}`}
        description="Here's what's happening with your page today."
      />
      <div className="flex flex-col gap-4" aria-hidden>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-96 rounded-lg" />
          <Skeleton className="h-96 rounded-lg" />
        </div>
      </div>
    </>
  );
}
