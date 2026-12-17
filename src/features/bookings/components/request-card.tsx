import { CalendarDays, Check, ChevronRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatRupees, formatWhen, respondInLabel } from "../lib/format";
import type { BookingRequest } from "../types";
import { CallerAvatar, CallTypeLabel } from "./call-meta";

interface RequestCardProps {
  request: BookingRequest;
  now: number;
  selected: boolean;
  accepting: boolean;
  onViewDetails: () => void;
  onAccept: () => void;
  onDecline: () => void;
}

/** Figma request card: 20px padding, 14px radius, 14px gaps; 15/13/11px type scale. */
export function RequestCard({
  request,
  now,
  selected,
  accepting,
  onViewDetails,
  onAccept,
  onDecline,
}: RequestCardProps) {
  const { name, handle, history, price, message, competingRequests } = request;

  return (
    <article
      className={cn(
        "animate-step-in rounded-card bg-surface flex flex-col gap-3.5 border p-5 transition-shadow duration-200",
        selected ? "border-action border-2" : "hover:shadow-sm",
      )}
    >
      <div className="flex items-start justify-between gap-3.5">
        <div className="flex min-w-0 items-start gap-2">
          <CallerAvatar name={name} />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-medium text-action font-semibold">{name}</span>
              <CallTypeLabel
                type={request.type}
                minutes={request.minutes}
                className="rounded-full px-2.5 py-1"
              />
            </p>
            <p className="text-compact text-content-secondary truncate">
              {handle} · {history}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-medium text-action font-semibold">{formatRupees(price)}</span>
          <Badge variant="warning">
            <Clock className="size-2.75" aria-hidden />
            {respondInLabel(request.respondBy, now)}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2">
        <p className="text-compact text-content flex items-center gap-1.5 font-medium">
          <CalendarDays className="size-3.5" aria-hidden />
          {formatWhen(request.startsAt, request.endsAt)}
        </p>
        {competingRequests > 0 && (
          <p className="rounded-chip-sm bg-surface-muted text-tiny text-content inline-flex items-center gap-1.5 px-2 py-1 font-medium">
            <Clock className="size-2.75" aria-hidden />
            {competingRequests} other request for this time · the first one you accept gets the slot
          </p>
        )}
      </div>

      {message && (
        <p className="text-compact text-content-secondary line-clamp-1 leading-4.75">“{message}”</p>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onViewDetails}
          className="text-compact text-content inline-flex items-center gap-1 font-medium hover:underline"
        >
          View details
          <ChevronRight className="size-3" aria-hidden />
        </button>
        <div className="ml-auto flex gap-2.5">
          <Button variant="secondary" size="sm" onClick={onDecline} disabled={accepting}>
            Decline
          </Button>
          <Button size="sm" onClick={onAccept} loading={accepting}>
            <Check className="size-3.5" aria-hidden />
            Accept
          </Button>
        </div>
      </div>
    </article>
  );
}
