import { Video } from "lucide-react";
import { GuardedLink } from "@/components/dashboard/navigation-guard";
import { buttonStyles } from "@/components/ui/button";
import { callLobbyHref, JOIN_WINDOW_MINUTES } from "../constants";
import { getCallPhase } from "../lib/call-phase";
import {
  callTypeLabel,
  firstName,
  formatClock,
  formatDuration,
  formatRelativeDay,
} from "../lib/format";
import type { UpcomingCall } from "../types";
import { CallerAvatar } from "./call-meta";

/** Dark "Next call" card. Join button states follow the C32 / C48 / C50 frames. */
export function NextCallCard({ call, now }: { call: UpcomingCall; now: number }) {
  const phase = getCallPhase(call, now);
  const untilStart = Date.parse(call.startsAt) - now;
  const opensLabel = `Opens at ${formatClock(Date.parse(call.startsAt) - JOIN_WINDOW_MINUTES * 60_000)}`;
  const live = phase === "live";

  return (
    <section
      aria-label="Next call"
      className="animate-step-in rounded-card bg-action flex flex-col gap-3.5 p-5"
    >
      <div className="flex items-center gap-2">
        <span className="bg-ink-soft text-tiny text-ink-muted inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium">
          {live && (
            <span aria-hidden className="animate-pulse-dot bg-danger size-1.5 rounded-full" />
          )}
          {live ? "Live now" : "Next call"}
        </span>
        <span className="text-caption text-ink-muted ml-auto font-medium">
          {live ? `Started ${formatDuration(-untilStart)} ago` : `in ${formatDuration(untilStart)}`}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <CallerAvatar
          name={call.name}
          className="bg-ink-soft text-medium [&>span]:text-content-inverse size-10"
        />
        <div className="flex min-w-0 flex-col gap-0.75">
          <p className="text-medium text-content-inverse font-semibold">{call.name}</p>
          <p className="text-caption text-ink-muted">
            {formatRelativeDay(call.startsAt, now)} · {callTypeLabel(call.type, call.minutes)}
          </p>
        </div>
      </div>
      {phase === "scheduled" ? (
        <p
          aria-disabled
          className="rounded-button bg-ink-soft text-compact text-ink-muted px-3.5 py-2 text-center font-semibold"
        >
          {opensLabel}
        </p>
      ) : (
        <GuardedLink
          href={callLobbyHref(call.id)}
          className={buttonStyles({
            variant: live ? "danger" : "light",
            size: "sm",
            fullWidth: true,
          })}
        >
          <Video className="size-3.5" aria-hidden />
          {live ? "Join now" : "Join call"}
        </GuardedLink>
      )}
      <p className="text-tiny text-content-muted">
        {phase === "scheduled" && `You can join ${JOIN_WINDOW_MINUTES} minutes before the call.`}
        {phase === "joinable" &&
          `Check your camera and mic in the lobby before ${firstName(call.name)} joins.`}
        {live && `${firstName(call.name)} is waiting for you.`}
      </p>
    </section>
  );
}
