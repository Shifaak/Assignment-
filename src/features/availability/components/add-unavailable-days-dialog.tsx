"use client";

import { CalendarDays, ChevronLeft, ChevronRight, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DISPLAY_TIMEZONE } from "@/features/bookings/constants";
import { useBookingsOverview } from "@/features/bookings/hooks/use-bookings";
import { callTypeLabel, formatClock } from "@/features/bookings/lib/format";
import { dayCount, formatLongDay, formatMonthDay, parseDate, toIsoDate } from "../lib/dates";
import { NOTE_MAX_LENGTH, type UnavailableDay } from "../schemas/availability.schema";

interface AddUnavailableDaysDialogProps {
  open: boolean;
  existing: UnavailableDay[];
  onClose: () => void;
  onAdd: (day: UnavailableDay) => void;
}

const dayKeyInDisplayZone = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: DISPLAY_TIMEZONE }).format(new Date(iso));

const calendarClasses = {
  root: "w-full",
  months: "relative",
  month_caption: "flex h-9 items-center justify-center",
  caption_label: "text-small font-semibold",
  nav: "absolute inset-x-0 top-0 flex items-center justify-between",
  button_previous:
    "grid size-9 place-items-center rounded-sm text-content-secondary hover:bg-surface-muted",
  button_next:
    "grid size-9 place-items-center rounded-sm text-content-secondary hover:bg-surface-muted",
  month_grid: "mt-2 w-full border-collapse",
  weekday: "h-8 text-center text-caption font-normal text-content-secondary",
  day: "p-0 text-center",
  day_button:
    "h-10 w-full text-small transition-colors hover:bg-surface-muted focus-visible:relative focus-visible:z-10",
  disabled: "text-content-disabled [&>button]:pointer-events-none",
  outside: "invisible",
  today: "font-semibold",
  range_start:
    "[&>button]:rounded-l-sm [&>button]:bg-action [&>button]:text-content-inverse [&>button:hover]:bg-action",
  range_end:
    "[&>button]:rounded-r-sm [&>button]:bg-action [&>button]:text-content-inverse [&>button:hover]:bg-action",
  range_middle: "[&>button]:bg-border-subtle [&>button]:text-content",
};

export function AddUnavailableDaysDialog({
  open,
  existing,
  onClose,
  onAdd,
}: AddUnavailableDaysDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && onClose()}
      title="Add unavailable days"
      description="Pick the days you’re not available. No one can book you on these days."
      align="start"
      size="lg"
      closable
    >
      {open && <AddForm existing={existing} onClose={onClose} onAdd={onAdd} />}
    </Dialog>
  );
}

function AddForm({ existing, onClose, onAdd }: Omit<AddUnavailableDaysDialogProps, "open">) {
  const { data } = useBookingsOverview();
  const [range, setRange] = useState<DateRange | undefined>();
  const [note, setNote] = useState("");

  const from = range?.from ? toIsoDate(range.from) : null;
  const to = range?.from ? toIsoDate(range.to ?? range.from) : null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const conflicts =
    from && to
      ? (data?.upcoming ?? []).filter((call) => {
          const key = dayKeyInDisplayZone(call.startsAt);
          return key >= from && key <= to;
        })
      : [];
  const blocked = existing[0];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (from && to)
          onAdd({ id: crypto.randomUUID(), from, to, note: note.trim() || undefined });
        onClose();
      }}
      className="flex flex-col gap-4"
    >
      <div className="rounded-lg border p-3">
        <DayPicker
          mode="range"
          selected={range}
          onSelect={setRange}
          weekStartsOn={1}
          showOutsideDays={false}
          startMonth={today}
          defaultMonth={today}
          disabled={[
            { before: today },
            ...existing.map((d) => ({ from: parseDate(d.from), to: parseDate(d.to) })),
          ]}
          classNames={calendarClasses}
          components={{
            Chevron: ({ orientation }) =>
              orientation === "left" ? (
                <ChevronLeft className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              ),
          }}
        />
        {blocked && (
          <p className="text-caption text-content-tertiary mt-2">
            {formatMonthDay(blocked.from)}–{formatMonthDay(blocked.to).replace(/^\w+ /, "")} is
            already unavailable{blocked.note ? ` (${blocked.note})` : ""}
          </p>
        )}
      </div>

      {from && to && (
        <p className="animate-fade-in bg-surface-muted text-small flex items-center gap-2 rounded-md px-3 py-2.5 font-medium">
          <CalendarDays className="text-content-secondary size-4" aria-hidden />
          {from === to
            ? formatLongDay(from)
            : `${formatLongDay(from)} – ${formatLongDay(to)}`} · {dayCount(from, to)}{" "}
          {dayCount(from, to) === 1 ? "day" : "days"} unavailable
        </p>
      )}

      <Input
        label="Note for yourself (optional)"
        value={note}
        maxLength={NOTE_MAX_LENGTH}
        placeholder="e.g. Goa shoot"
        className="h-11"
        onChange={(e) => setNote(e.target.value)}
      />

      {conflicts.length > 0 && (
        <div
          role="alert"
          className="animate-fade-in bg-warning-subtle text-small text-warning rounded-md p-4"
        >
          <p className="flex items-center gap-2 font-semibold">
            <TriangleAlert className="size-4" aria-hidden />
            {conflicts.length} booked {conflicts.length === 1 ? "call falls" : "calls fall"} on
            these days
          </p>
          <ul className="mt-2 flex flex-col gap-1">
            {conflicts.map((call) => (
              <li key={call.id}>
                <span className="font-semibold">{call.name}</span>{" "}
                <span className="text-caption">
                  {new Intl.DateTimeFormat("en-US", {
                    timeZone: DISPLAY_TIMEZONE,
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  }).format(new Date(call.startsAt))}{" "}
                  · {formatClock(call.startsAt)} ·{" "}
                  {callTypeLabel(call.type, call.minutes).split(" · ")[0]}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2">
            These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get
            your booking link to pick another time.
          </p>
        </div>
      )}

      <div className="flex justify-end gap-3">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={!from}>
          Add unavailable days
        </Button>
      </div>
    </form>
  );
}
