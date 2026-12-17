"use client";

import { CalendarDays, Handshake } from "lucide-react";
import { useState } from "react";
import { GuardedLink } from "@/components/dashboard/navigation-guard";
import { PageHeader } from "@/components/dashboard/page-header";
import { buttonStyles } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import { BOOKINGS_ROUTES } from "@/config/routes";
import {
  useAcceptRequest,
  useCancelAllCalls,
  useCancelCall,
  useDeclineRequest,
} from "../hooks/use-bookings";
import { useNow } from "../hooks/use-now";
import { getNextCall } from "../lib/call-phase";
import type { BookingRequest, BookingsOverview, RequestSource, UpcomingCall } from "../types";
import { AiSummaryCard } from "./ai-summary-card";
import { BookingLinkCard } from "./booking-link-card";
import { CallDetailsSheet, type DetailsTarget } from "./call-details-sheet";
import { DeclineDialog } from "./decline-dialog";
import { NextCallCard } from "./next-call-card";
import { RequestList } from "./request-list";
import { StatCards } from "./stat-cards";
import { SummaryCards } from "./summary-cards";
import { UpcomingList } from "./upcoming-list";

const SOURCE_TABS = [
  { value: "brand", label: "Brands" },
  { value: "fan", label: "Fans" },
] as const;

type CancelTarget = UpcomingCall | "all" | null;

export function BookingsDashboard({ data }: { data: BookingsOverview }) {
  const now = useNow();
  const [source, setSource] = useState<RequestSource>("fan");
  const [details, setDetails] = useState<DetailsTarget | null>(null);
  const [declining, setDeclining] = useState<BookingRequest | null>(null);
  const [cancelTarget, setCancelTarget] = useState<CancelTarget>(null);

  const accept = useAcceptRequest();
  const decline = useDeclineRequest();
  const cancelCall = useCancelCall();
  const cancelAll = useCancelAllCalls();

  const requests = data.requests.filter((r) => r.source === source);
  const upcoming = data.upcoming.filter((c) => c.source === source);
  const nextCall = getNextCall(data.upcoming, now);

  const handleAccept = (request: BookingRequest) => {
    accept.mutate(request.id);
    setDetails(null);
  };

  const handleDecline = (request: BookingRequest) => {
    setDetails(null);
    setDeclining(request);
  };

  const confirmCancel = () => {
    const onSuccess = () => setCancelTarget(null);
    if (cancelTarget === "all") cancelAll.mutate(undefined, { onSuccess });
    else if (cancelTarget) cancelCall.mutate(cancelTarget.id, { onSuccess });
  };

  const upcomingCount = data.upcoming.filter((c) => Date.parse(c.endsAt) > now).length;

  return (
    <>
      <PageHeader
        title="Bookings"
        description="Manage 1:1 call requests from fans and brands, and your upcoming calls."
        actions={
          <>
            <GuardedLink
              href={BOOKINGS_ROUTES.settings}
              className={buttonStyles({ variant: "secondary", size: "md" })}
            >
              <CalendarDays className="size-4" aria-hidden />
              Manage availability &amp; Pricing
            </GuardedLink>
            <GuardedLink href="/brands-work" className={buttonStyles({ size: "md" })}>
              <Handshake className="size-4" aria-hidden />
              Schedule a brand call
            </GuardedLink>
          </>
        }
      />

      <div className="flex flex-col gap-8">
        <StatCards stats={data.stats} />
        <hr />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21.25rem]">
          <div className="flex min-w-0 flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedTabs
                label="Request source"
                value={source}
                tabs={SOURCE_TABS}
                onChange={setSource}
              />
              <GuardedLink
                href={BOOKINGS_ROUTES.past}
                className="text-small text-content inline-flex items-center gap-1 font-medium hover:underline"
              >
                Past calls ›
              </GuardedLink>
            </div>
            <RequestList
              key={source}
              requests={requests}
              source={source}
              now={now}
              selectedId={details?.kind === "request" ? details.request.id : undefined}
              acceptingId={accept.isPending ? accept.variables : undefined}
              onViewDetails={(request) => setDetails({ kind: "request", request })}
              onAccept={handleAccept}
              onDecline={handleDecline}
            />
            <UpcomingList
              key={`upcoming-${source}`}
              calls={upcoming}
              now={now}
              canCancelAll={upcomingCount > 0}
              onDetails={(call) => setDetails({ kind: "call", call })}
              onCancel={setCancelTarget}
              onCancelAll={() => setCancelTarget("all")}
            />
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-8">
            <SummaryCards summary={data.summary} nextCall={nextCall} now={now} />
            {nextCall && <NextCallCard call={nextCall} now={now} />}
            <AiSummaryCard brands={data.aiSummary.brands} />
            <BookingLinkCard link={data.bookingLink} />
          </aside>
        </div>
      </div>

      <CallDetailsSheet
        target={details}
        now={now}
        onClose={() => setDetails(null)}
        onAccept={handleAccept}
        onDecline={handleDecline}
        onCancel={(call) => {
          setDetails(null);
          setCancelTarget(call);
        }}
      />
      <DeclineDialog
        request={declining}
        submitting={decline.isPending}
        onClose={() => setDeclining(null)}
        onSubmit={(input) =>
          declining &&
          decline.mutate({ id: declining.id, ...input }, { onSuccess: () => setDeclining(null) })
        }
      />
      <ConfirmDialog
        open={!!cancelTarget}
        title={cancelTarget === "all" ? "Cancel all upcoming calls?" : "Cancel this call?"}
        description={
          cancelTarget === "all"
            ? `All ${upcomingCount} upcoming calls will be cancelled and everyone is refunded automatically.`
            : "The booker is refunded automatically and the slot opens up again."
        }
        confirmLabel={cancelTarget === "all" ? "Cancel all calls" : "Cancel call"}
        keepLabel="Keep calls"
        loading={cancelCall.isPending || cancelAll.isPending}
        onConfirm={confirmCancel}
        onClose={() => setCancelTarget(null)}
      />
    </>
  );
}
