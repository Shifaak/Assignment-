"use client";

import { useBookingsOverview } from "../hooks/use-bookings";
import { BookingsDashboard } from "./bookings-dashboard";
import { BookingsSkeleton } from "./bookings-skeleton";
import { FirstTimeIntro } from "./first-time-intro";
import { ErrorState } from "@/components/ui/error-state";

export function BookingsPage() {
  const { data, isPending, isError, error, refetch, isRefetching } = useBookingsOverview();

  if (isPending) return <BookingsSkeleton />;
  if (isError)
    return <ErrorState error={error} onRetry={() => refetch()} retrying={isRefetching} />;
  return data.setupComplete ? <BookingsDashboard data={data} /> : <FirstTimeIntro />;
}
