import { Bell, CalendarDays, Wallet } from "lucide-react";
import { formatClock, formatRupees, isSameDay } from "../lib/format";
import type { BookingsOverview, UpcomingCall } from "../types";

interface SummaryCardsProps {
  summary: BookingsOverview["summary"];
  nextCall: UpcomingCall | null;
  now: number;
}

const pad = (n: number) => String(n).padStart(2, "0");
const card = "flex animate-step-in flex-col gap-1 rounded-card border bg-surface p-4";

export function SummaryCards({ summary, nextCall, now }: SummaryCardsProps) {
  const { needsResponse, upcomingThisWeek, earned } = summary;
  const brandLabel = needsResponse.brands === 1 ? "brand" : "brands";

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <article className={card}>
          <p className="text-compact text-content-secondary flex items-start gap-2 font-medium">
            <Bell className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Needs your response
          </p>
          <p className="text-heading text-action font-semibold">{pad(needsResponse.total)}</p>
          <p className="text-caption text-content-muted">
            {needsResponse.fans} from fans · {needsResponse.brands} from {brandLabel}
          </p>
        </article>
        <article className={card}>
          <p className="text-compact text-content-secondary flex items-start gap-2 font-medium">
            <CalendarDays className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Upcoming this week
          </p>
          <p className="text-heading text-action font-semibold">{pad(upcomingThisWeek)}</p>
          <p className="text-caption text-content-muted">
            {nextCall
              ? `Next: ${isSameDay(nextCall.startsAt, now) ? "Today" : "Soon"}, ${formatClock(nextCall.startsAt)}`
              : "Nothing scheduled"}
          </p>
        </article>
      </div>
      <article className={card}>
        <p className="text-compact text-content-secondary flex items-center gap-2 font-medium">
          <Wallet className="size-3.5" aria-hidden />
          Earned from calls · {earned.monthLabel}
        </p>
        <p className="text-heading text-action font-semibold">{formatRupees(earned.amount)}</p>
        <p className="text-caption text-content-muted">
          +{earned.deltaPercent}% vs {earned.comparedTo}
        </p>
      </article>
    </div>
  );
}
