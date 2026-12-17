"use client";

import { CalendarDays, CircleDollarSign, Globe } from "lucide-react";
import { useState } from "react";
import { useUnsavedChangesGuard } from "@/components/dashboard/navigation-guard";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { BOOKINGS_ROUTES } from "@/config/routes";
import { ErrorState } from "@/components/ui/error-state";
import { notify } from "@/lib/notify";
import {
  useAvailability,
  usePricing,
  useSaveAvailability,
  useSavePricing,
} from "../hooks/use-availability";
import { useDraft } from "../hooks/use-draft";
import {
  availabilitySchema,
  TIMEZONES,
  type AvailabilityResponse,
} from "../schemas/availability.schema";
import { pricingSchema, type PricingSettings } from "../schemas/pricing.schema";
import { AvailabilityPanel } from "./availability-panel";
import { BookingPagePill } from "./booking-page-pill";
import { PricingPanel } from "./pricing-panel";
import { UnsavedChangesDialog, type UnsavedCopy } from "./unsaved-changes-dialog";

type Tab = "availability" | "pricing";
type Pending = { kind: "leave"; proceed: () => void } | { kind: "switch"; to: Tab };

const TABS = [
  {
    value: "availability",
    label: "Availability",
    icon: <CalendarDays className="size-4" aria-hidden />,
  },
  { value: "pricing", label: "Pricing", icon: <CircleDollarSign className="size-4" aria-hidden /> },
] as const;

type Timezone = (typeof TIMEZONES)[number];

const TIMEZONE_LABELS: Record<Timezone, string> = {
  "Asia/Kolkata": "Asia/Kolkata (IST)",
  "Asia/Dubai": "Asia/Dubai (GST)",
  "Asia/Singapore": "Asia/Singapore (SGT)",
  "Europe/London": "Europe/London (GMT)",
  "America/New_York": "America/New_York (ET)",
  "America/Los_Angeles": "America/Los_Angeles (PT)",
};

const TIMEZONE_OPTIONS = TIMEZONES.map((tz) => ({ value: tz, label: TIMEZONE_LABELS[tz] }));

const COPY = {
  availability: { noun: "availability", changed: "weekly hours", other: "Pricing" },
  pricing: { noun: "pricing", changed: "prices", other: "Availability" },
} as const;

export function AvailabilityPricingPage() {
  const availability = useAvailability();
  const pricing = usePricing();

  if (availability.isPending || pricing.isPending) {
    return (
      <div role="status" aria-label="Loading availability" className="flex flex-col gap-6">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
          <Skeleton className="h-136 rounded-xl" />
          <Skeleton className="h-136 rounded-xl" />
        </div>
      </div>
    );
  }
  if (availability.isError || pricing.isError) {
    return (
      <ErrorState
        error={availability.error ?? pricing.error}
        onRetry={() => {
          availability.refetch();
          pricing.refetch();
        }}
      />
    );
  }
  return <Editor data={availability.data} savedPricing={pricing.data} />;
}

function Editor({
  data,
  savedPricing,
}: {
  data: AvailabilityResponse;
  savedPricing: PricingSettings;
}) {
  const [tab, setTab] = useState<Tab>("availability");
  const [pending, setPending] = useState<Pending | null>(null);
  const availabilityDraft = useDraft(data.availability);
  const pricingDraft = useDraft(savedPricing);
  const saveAvailability = useSaveAvailability();
  const savePricing = useSavePricing();

  const dirtyTab: Tab | null = availabilityDraft.isDirty
    ? "availability"
    : pricingDraft.isDirty
      ? "pricing"
      : null;
  const saving = saveAvailability.isPending || savePricing.isPending;
  const pricingValid = pricingSchema.safeParse(pricingDraft.value).success;
  const canSave =
    tab === "availability" ? availabilityDraft.isDirty : pricingDraft.isDirty && pricingValid;

  useUnsavedChangesGuard(dirtyTab !== null, (proceed) => {
    setPending({ kind: "leave", proceed });
    return true;
  });

  const save = async (which: Tab) => {
    if (which === "availability") {
      const result = availabilitySchema.safeParse(availabilityDraft.value);
      if (!result.success)
        return notify.error(result.error.issues[0]?.message ?? "Please check your hours.");
      await saveAvailability.mutateAsync(result.data);
      availabilityDraft.discard();
    } else {
      await savePricing.mutateAsync(pricingDraft.value);
      pricingDraft.discard();
    }
    return true;
  };

  const finish = () => {
    if (pending?.kind === "leave") pending.proceed();
    else if (pending) setTab(pending.to);
    setPending(null);
  };

  const requestTab = (next: Tab) =>
    dirtyTab && next !== tab ? setPending({ kind: "switch", to: next }) : setTab(next);

  const copy: UnsavedCopy | null =
    pending && dirtyTab
      ? {
          title: `Save changes to ${COPY[dirtyTab].noun}?`,
          description:
            pending.kind === "leave"
              ? `You changed your ${COPY[dirtyTab].changed}. If you leave now, these changes won’t be saved.`
              : `You changed your ${COPY[dirtyTab].changed}. Save them before you switch to ${COPY[dirtyTab].other}, or they’ll be lost.`,
          saveLabel: pending.kind === "leave" ? "Save and leave" : `Save ${COPY[dirtyTab].noun}`,
          stayLabel:
            pending.kind === "leave"
              ? "Keep editing"
              : `Stay on ${tab === "availability" ? "Availability" : "Pricing"}`,
        }
      : null;

  return (
    <div className="pb-28">
      <PageHeader
        title="Availability & pricing"
        description="Set when people can book you, and what your calls cost."
        back={{ href: BOOKINGS_ROUTES.root, label: "Bookings" }}
        actions={
          <>
            {tab === "availability" && (
              <Select
                variant="outlined"
                label="Time zone"
                icon={<Globe className="size-3.5" aria-hidden />}
                value={availabilityDraft.value.timezone}
                onValueChange={(timezone) =>
                  availabilityDraft.update((a) => ({ ...a, timezone: timezone as Timezone }))
                }
                options={TIMEZONE_OPTIONS}
              />
            )}
            <Button disabled={!canSave} loading={saving} onClick={() => save(tab)}>
              {saving ? "Saving…" : tab === "availability" ? "Save availability" : "Save pricing"}
            </Button>
          </>
        }
      />

      <SegmentedTabs
        label="Availability or pricing"
        value={tab}
        tabs={TABS}
        onChange={requestTab}
        className="mb-6"
      />

      <div key={tab} className="animate-step-in">
        {tab === "availability" ? (
          <AvailabilityPanel
            availability={availabilityDraft.value}
            barter={data.barter}
            onChange={availabilityDraft.update}
          />
        ) : (
          <PricingPanel
            pricing={pricingDraft.value}
            onChange={(next) => pricingDraft.update(() => next)}
          />
        )}
      </div>

      <UnsavedChangesDialog
        copy={copy}
        saving={saving}
        onStay={() => setPending(null)}
        onDiscard={() => {
          (dirtyTab === "availability" ? availabilityDraft : pricingDraft).discard();
          finish();
        }}
        onSave={async () => {
          if (dirtyTab && (await save(dirtyTab))) finish();
        }}
      />
      <BookingPagePill label={data.bookingPage.label} url={data.bookingPage.url} />
    </div>
  );
}
