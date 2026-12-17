"use client";

import { Video, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GuardedLink } from "@/components/dashboard/navigation-guard";
import { Button, buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { callLobbyHref, NOTIFY_BEFORE_MINUTES, SNOOZE_MINUTES } from "../constants";
import { useBookingsOverview } from "../hooks/use-bookings";
import { useNow } from "../hooks/use-now";
import { getCallPhase, getNextCall } from "../lib/call-phase";
import { callTypeLabel, firstName } from "../lib/format";
import { CallerAvatar } from "./call-meta";

/** Figma call notification: 360px wide, 16px padding and radius, top-right. */
export function CallNotifications() {
  const pathname = usePathname();
  const { data } = useBookingsOverview();
  const now = useNow(10_000);
  const [dismissed, setDismissed] = useState<ReadonlySet<string>>(new Set());
  const [snoozedUntil, setSnoozedUntil] = useState<Record<string, number>>({});

  const call = data ? getNextCall(data.upcoming, now) : null;
  if (!call || pathname.startsWith("/call/")) return null;

  const phase = getCallPhase(call, now);
  const untilStart = Date.parse(call.startsAt) - now;
  const due = phase === "live" || untilStart <= NOTIFY_BEFORE_MINUTES * 60_000;
  const key = `${call.id}:${phase}`;
  if (!due || dismissed.has(key) || (snoozedUntil[call.id] ?? 0) > now) return null;

  const live = phase === "live";
  const name = firstName(call.name);
  const minutesLeft = Math.max(1, Math.ceil(untilStart / 60_000));
  const dismiss = () => setDismissed((prev) => new Set(prev).add(key));
  const snooze = () =>
    setSnoozedUntil((prev) => ({ ...prev, [call.id]: now + SNOOZE_MINUTES * 60_000 }));

  return (
    <div
      role="status"
      aria-live={live ? "assertive" : "polite"}
      className="animate-toast-in bg-surface shadow-notification fixed top-6 right-4 z-40 flex w-[calc(100%-2rem)] max-w-90 flex-col gap-3 rounded-lg border p-4 sm:right-6"
    >
      <div className="flex items-start gap-3">
        <CallerAvatar name={call.name} className="text-medium size-10" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.75">
          <p
            className={cn(
              "text-tiny tracking-overline flex items-center gap-1.5 font-semibold uppercase",
              live ? "text-danger" : "text-content-secondary",
            )}
          >
            {live && (
              <span aria-hidden className="animate-pulse-dot bg-danger size-1.5 rounded-full" />
            )}
            {live ? "Live now" : `Starts in ${minutesLeft} min`}
          </p>
          <p className="text-medium text-action font-semibold">
            {live
              ? `${name} is waiting — your call has started`
              : `Your call with ${name} is coming up`}
          </p>
          <p className="text-caption text-content-secondary">
            {call.name} · {callTypeLabel(call.type, call.minutes)}
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss notification"
          className="text-compact text-content-muted hover:text-content font-medium"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" className="flex-1" onClick={live ? dismiss : snooze}>
          {live ? "Dismiss" : `Remind me in ${SNOOZE_MINUTES} min`}
        </Button>
        <GuardedLink
          href={callLobbyHref(call.id)}
          className={buttonStyles({
            variant: live ? "danger" : "primary",
            size: "sm",
            className: "flex-1",
          })}
        >
          <Video className="size-3.5" aria-hidden />
          {live ? "Join now" : "Open lobby"}
        </GuardedLink>
      </div>
    </div>
  );
}
