import { Clock, MoreHorizontal, Video } from "lucide-react";
import { GuardedLink } from "@/components/dashboard/navigation-guard";
import { Badge } from "@/components/ui/badge";
import { Button, buttonStyles } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { callLobbyHref } from "../constants";
import { getCallPhase } from "../lib/call-phase";
import { callSummary, dateTile, formatDuration } from "../lib/format";
import type { UpcomingCall } from "../types";
import { CallerAvatar, CallTypeIcon } from "./call-meta";

interface UpcomingRowProps {
  call: UpcomingCall;
  now: number;
  onDetails: () => void;
  onCancel: () => void;
}

/** Figma upcoming row: 20×16 padding, 54px date tile, 14px name, 13px meta. */
export function UpcomingRow({ call, now, onDetails, onCancel }: UpcomingRowProps) {
  const phase = getCallPhase(call, now);
  const tile = dateTile(call.startsAt, now);
  const untilStart = Date.parse(call.startsAt) - now;
  const joinClass = buttonStyles({ variant: phase === "live" ? "danger" : "primary", size: "sm" });

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4 sm:flex-nowrap">
      <div
        className={cn(
          "rounded-button flex w-13.5 shrink-0 flex-col items-center gap-0.5 py-2 font-semibold",
          tile.isToday ? "bg-action text-content-inverse" : "bg-surface-muted text-action",
        )}
      >
        <span
          className={cn(
            "text-micro tracking-date",
            tile.isToday ? "text-ink-muted" : "text-content-muted",
          )}
        >
          {tile.label}
        </span>
        <span className="text-lg leading-tight">{tile.day}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <CallerAvatar name={call.name} />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-small text-action truncate font-semibold">{call.name}</p>
          <p className="text-compact text-content-secondary flex items-center gap-2">
            <CallTypeIcon type={call.type} className="size-3.25 shrink-0" />
            <span className="truncate">{callSummary(call)}</span>
          </p>
        </div>
      </div>
      <div className="ml-auto flex items-center gap-2.5">
        {phase === "scheduled" && tile.isToday && (
          <span className="text-caption text-content hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 font-medium sm:inline-flex">
            <Clock className="size-3" aria-hidden />
            Starts in {formatDuration(untilStart)}
          </span>
        )}
        {phase === "joinable" && (
          <Badge variant="success" className="text-caption px-2.5 py-1.5">
            <Clock className="size-3" aria-hidden />
            Starts in {formatDuration(untilStart)}
          </Badge>
        )}
        {phase === "live" && (
          <Badge variant="danger" className="text-caption px-2.5 py-1.5">
            <span aria-hidden className="animate-pulse-dot bg-danger size-1.5 rounded-full" />
            Live
          </Badge>
        )}
        {phase !== "scheduled" ? (
          <GuardedLink href={callLobbyHref(call.id)} className={joinClass}>
            <Video className="size-3.5" aria-hidden />
            {phase === "live" ? "Join now" : "Join"}
          </GuardedLink>
        ) : (
          !tile.isToday && (
            <Button variant="secondary" size="sm" onClick={onDetails}>
              Details
            </Button>
          )
        )}
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={`More options for ${call.name}`}
            className="text-content hover:bg-surface-muted grid size-8.5 place-items-center rounded-sm transition-colors"
          >
            <MoreHorizontal className="size-4" aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={onDetails}>View details</DropdownMenuItem>
            <DropdownMenuItem onSelect={onCancel} destructive>
              Cancel call
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </li>
  );
}
