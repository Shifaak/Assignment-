import { CalendarX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { isCallOver } from "../lib/call-phase";
import type { UpcomingCall } from "../types";
import { SectionHeading } from "./section-heading";
import { UpcomingRow } from "./upcoming-row";

interface UpcomingListProps {
  calls: UpcomingCall[];
  now: number;
  canCancelAll: boolean;
  onDetails: (call: UpcomingCall) => void;
  onCancel: (call: UpcomingCall) => void;
  onCancelAll: () => void;
}

export function UpcomingList({
  calls,
  now,
  canCancelAll,
  onDetails,
  onCancel,
  onCancelAll,
}: UpcomingListProps) {
  const visible = calls.filter((call) => !isCallOver(call, now));

  return (
    <section aria-labelledby="upcoming-heading" className="flex flex-col gap-3">
      <SectionHeading id="upcoming-heading" count={visible.length}>
        Upcoming
      </SectionHeading>
      {visible.length ? (
        <ul className="bg-surface divide-y overflow-hidden rounded-lg border">
          {visible.map((call) => (
            <UpcomingRow
              key={call.id}
              call={call}
              now={now}
              onDetails={() => onDetails(call)}
              onCancel={() => onCancel(call)}
            />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={CalendarX}
          title="No upcoming calls"
          description="Accepted requests will show up here."
        />
      )}
      {canCancelAll && visible.length > 0 && (
        <Button variant="danger" size="md" className="mt-4 self-center" onClick={onCancelAll}>
          Cancel all upcoming calls
        </Button>
      )}
    </section>
  );
}
