"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { copyHours, DAY_LABELS, DAY_SHORT, defaultCopyTargets, hasSameHours } from "../lib/hours";
import { formatRange } from "../lib/time";
import { DAYS, type AvailabilitySettings, type DayKey } from "../schemas/availability.schema";

interface CopyHoursPopoverProps {
  source: DayKey;
  weekly: AvailabilitySettings["weekly"];
  onApply: (weekly: AvailabilitySettings["weekly"]) => void;
}

function joinDays(days: DayKey[]) {
  const names = days.map((d) => DAY_SHORT[d]);
  return names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
    : (names[0] ?? "");
}

export function CopyHoursPopover({ source, weekly, onApply }: CopyHoursPopoverProps) {
  const [open, setOpen] = useState(false);
  const disabled = !weekly[source].enabled;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        className={cn(
          "text-caption rounded-sm px-2 py-1 transition-colors",
          open ? "text-content font-semibold" : "text-content-muted hover:text-content",
          disabled && "pointer-events-none opacity-60",
        )}
      >
        Copy<span className="sr-only"> {DAY_LABELS[source]}&apos;s hours to other days</span>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        {open && (
          <CopyForm
            key={source}
            source={source}
            weekly={weekly}
            onClose={() => setOpen(false)}
            onApply={(next) => {
              onApply(next);
              setOpen(false);
            }}
          />
        )}
      </PopoverContent>
    </Popover>
  );
}

function CopyForm({
  source,
  weekly,
  onClose,
  onApply,
}: CopyHoursPopoverProps & { onClose: () => void }) {
  const [targets, setTargets] = useState<Set<DayKey>>(
    () => new Set(defaultCopyTargets(weekly, source)),
  );
  const others = DAYS.filter((d) => d !== source);
  const sameDays = others.filter((d) => hasSameHours(weekly[d], weekly[source]));
  const allSame = others.every((d) => !weekly[d].enabled || sameDays.includes(d));

  const toggle = (day: DayKey, checked: boolean) =>
    setTargets((prev) => {
      const next = new Set(prev);
      if (checked) next.add(day);
      else next.delete(day);
      return next;
    });

  const selected = [...targets];
  const submitLabel =
    selected.length === 1
      ? `Copy to ${DAY_LABELS[selected[0]]}`
      : `Copy to ${selected.length} days`;

  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="font-semibold">Copy {DAY_LABELS[source]}’s hours to</p>
        <p className="text-caption text-content-secondary">
          {weekly[source].ranges.map(formatRange).join(", ")}
        </p>
      </div>
      {allSame && sameDays.length > 0 && (
        <p className="bg-surface-muted text-caption text-content-secondary rounded-sm p-3">
          {joinDays(sameDays)} already have these hours — nothing to copy there.
        </p>
      )}
      <ul className="flex flex-col gap-1">
        {others.map((day) => {
          const same = sameDays.includes(day);
          return (
            <li key={day} className="flex items-center justify-between py-1.5">
              <Checkbox
                label={DAY_LABELS[day]}
                checked={same || targets.has(day)}
                disabled={same}
                onChange={(e) => toggle(day, e.target.checked)}
                className={cn("text-small", same && "text-content-tertiary")}
              />
              {same && <span className="text-caption text-content-tertiary">Same hours</span>}
              {!weekly[day].enabled && (
                <span className="text-caption text-content-tertiary">Turns it on</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="text-caption text-content-tertiary">Replaces the hours on the days you pick.</p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          size="sm"
          disabled={!selected.length}
          onClick={() => onApply(copyHours(weekly, source, selected))}
        >
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}
