import { Inbox } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import type { BookingRequest, RequestSource } from "../types";
import { RequestCard } from "./request-card";
import { SectionHeading } from "./section-heading";

interface RequestListProps {
  requests: BookingRequest[];
  source: RequestSource;
  now: number;
  selectedId?: string;
  acceptingId?: string;
  onViewDetails: (request: BookingRequest) => void;
  onAccept: (request: BookingRequest) => void;
  onDecline: (request: BookingRequest) => void;
}

export function RequestList({
  requests,
  source,
  now,
  selectedId,
  acceptingId,
  onViewDetails,
  onAccept,
  onDecline,
}: RequestListProps) {
  return (
    <section aria-labelledby="requests-heading" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SectionHeading id="requests-heading" count={requests.length}>
          Needs your response
        </SectionHeading>
        <p className="text-caption text-content-tertiary">
          Unanswered requests expire after 48h, or 2h before the call
        </p>
      </div>
      {requests.length ? (
        requests.map((request) => (
          <RequestCard
            key={request.id}
            request={request}
            now={now}
            selected={selectedId === request.id}
            accepting={acceptingId === request.id}
            onViewDetails={() => onViewDetails(request)}
            onAccept={() => onAccept(request)}
            onDecline={() => onDecline(request)}
          />
        ))
      ) : (
        <EmptyState
          icon={Inbox}
          title="You're all caught up"
          description={`New ${source === "fan" ? "fan" : "brand"} requests will show up here for you to accept or decline.`}
        />
      )}
    </section>
  );
}
