import { CalendarDays, Clock, Video, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { DISPLAY_TIMEZONE_LABEL } from "../constants";
import { callTypeLabel, firstName, formatRupees, formatWhen, respondInLabel } from "../lib/format";
import type { BookingRequest, UpcomingCall } from "../types";
import { CallerAvatar } from "./call-meta";

export type DetailsTarget =
  { kind: "request"; request: BookingRequest } | { kind: "call"; call: UpcomingCall };

interface CallDetailsSheetProps {
  target: DetailsTarget | null;
  now: number;
  onClose: () => void;
  onAccept: (request: BookingRequest) => void;
  onDecline: (request: BookingRequest) => void;
  onCancel: (call: UpcomingCall) => void;
}

const Row = ({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) => (
  <div className="flex items-start gap-3">
    <span className="bg-surface-muted text-content grid size-8 shrink-0 place-items-center rounded-sm">
      {icon}
    </span>
    <div className="flex min-w-0 flex-col gap-0.5">
      <p className="text-caption text-content-secondary">{label}</p>
      {children}
    </div>
  </div>
);

/** Figma request panel: 28px padding, 20px gaps, 500px wide. */
export function CallDetailsSheet({
  target,
  now,
  onClose,
  onAccept,
  onDecline,
  onCancel,
}: CallDetailsSheetProps) {
  const person = target ? (target.kind === "request" ? target.request : target.call) : null;
  const request = target?.kind === "request" ? target.request : null;

  return (
    <Sheet
      open={!!target}
      onOpenChange={(open) => !open && onClose()}
      title={person ? `${person.name} — call details` : "Call details"}
      hideTitle
    >
      {person && (
        <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-7">
          <div className="flex items-start gap-3.5 pr-8">
            <CallerAvatar name={person.name} className="bg-surface-muted text-subheading size-13" />
            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="text-title text-action font-semibold">{person.name}</h2>
              {request && (
                <>
                  <p className="text-compact text-content-secondary">
                    {request.handle} · {request.sinceLabel}
                  </p>
                  <div className="mt-0.5 flex flex-wrap gap-1.5">
                    <Badge>{request.history}</Badge>
                    <Badge variant="warning">
                      <Clock className="size-2.75" aria-hidden />
                      {respondInLabel(request.respondBy, now)}
                    </Badge>
                  </div>
                </>
              )}
            </div>
          </div>
          <hr />
          <div className="flex flex-col gap-3.5">
            <Row icon={<Video className="size-3.75" aria-hidden />} label="Call">
              <p className="text-small text-action font-semibold">
                {callTypeLabel(person.type, person.minutes).replace(" · ", " call · ")}
              </p>
            </Row>
            <Row icon={<CalendarDays className="size-3.75" aria-hidden />} label="When">
              <p className="text-small text-action font-semibold">
                {formatWhen(person.startsAt, person.endsAt)} {DISPLAY_TIMEZONE_LABEL}
              </p>
              {request && request.competingRequests > 0 && (
                <p className="text-note text-content-muted">
                  {request.competingRequests} other request for this time — the first one you accept
                  gets the slot
                </p>
              )}
            </Row>
            <Row icon={<Wallet className="size-3.75" aria-hidden />} label="Payment">
              <p className="text-small text-action font-semibold">
                {formatRupees(person.price)} paid
              </p>
              <p className="text-note text-content-muted">
                {request
                  ? `Held safely until you accept. Refunded to ${firstName(request.name)} automatically if you decline.`
                  : "Paid out to your wallet after the call ends."}
              </p>
            </Row>
          </div>
          {request?.message && (
            <div className="bg-surface-muted flex flex-col gap-1.5 rounded-md px-4 py-3.5">
              <p className="text-caption text-content-secondary font-semibold">
                Message from {firstName(request.name)}
              </p>
              <p className="text-small text-content leading-5.25">“{request.message}”</p>
            </div>
          )}
          <div className="mt-auto flex items-center justify-end gap-2.5 border-t pt-4">
            {request ? (
              <>
                <Button
                  variant="secondary"
                  className="border-danger text-danger"
                  onClick={() => onDecline(request)}
                >
                  Decline
                </Button>
                <Button onClick={() => onAccept(request)}>Accept</Button>
              </>
            ) : (
              <Button
                variant="secondary"
                className="border-danger text-danger"
                onClick={() => target?.kind === "call" && onCancel(target.call)}
              >
                Cancel call
              </Button>
            )}
          </div>
        </div>
      )}
    </Sheet>
  );
}
