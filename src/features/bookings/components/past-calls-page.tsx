"use client";

import { History } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { BOOKINGS_ROUTES } from "@/config/routes";
import { usePastCalls } from "../hooks/use-bookings";
import { callSummary, formatDay } from "../lib/format";
import type { PastCall } from "../types";
import { CallerAvatar } from "./call-meta";
import { ErrorState } from "@/components/ui/error-state";

const OUTCOME: Record<PastCall["outcome"], { label: string; variant: BadgeProps["variant"] }> = {
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "neutral" },
  declined: { label: "Declined", variant: "danger" },
};

export function PastCallsPage() {
  const { data, isPending, isError, error, refetch, isRefetching } = usePastCalls();

  return (
    <>
      <PageHeader
        title="Past calls"
        description="Your booking history."
        back={{ href: BOOKINGS_ROUTES.root, label: "Bookings" }}
      />
      {isPending ? (
        <div className="flex flex-col gap-3" role="status" aria-label="Loading past calls">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-20 rounded-lg" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState error={error} onRetry={() => refetch()} retrying={isRefetching} />
      ) : data.length ? (
        <ul className="bg-surface divide-y overflow-hidden rounded-lg border">
          {data.map((call) => (
            <li key={call.id} className="flex flex-wrap items-center gap-4 p-4">
              <CallerAvatar name={call.name} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{call.name}</p>
                <p className="text-small text-content-secondary truncate">
                  {formatDay(call.startsAt)} · {callSummary(call)}
                </p>
              </div>
              <Badge variant={OUTCOME[call.outcome].variant}>{OUTCOME[call.outcome].label}</Badge>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={History}
          title="No past calls yet"
          description="Completed, declined and cancelled calls will appear here."
        />
      )}
    </>
  );
}
