"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { DAY_LABELS, suggestRange } from "../lib/hours";
import { formatRange } from "../lib/time";
import {
  MAX_RANGES_PER_DAY,
  type AvailabilitySettings,
  type DayHours,
  type DayKey,
  type TimeRange,
} from "../schemas/availability.schema";
import { CopyHoursPopover } from "./copy-hours-popover";
import { RangeEditor } from "./range-editor";

interface DayRowProps {
  day: DayKey;
  hours: DayHours;
  weekly: AvailabilitySettings["weekly"];
  onToggle: (enabled: boolean) => void;
  onRangesChange: (ranges: TimeRange[]) => void;
  onCopy: (weekly: AvailabilitySettings["weekly"]) => void;
}

type Editing = { index: number } | "new" | null;

export function DayRow({ day, hours, weekly, onToggle, onRangesChange, onCopy }: DayRowProps) {
  const [editing, setEditing] = useState<Editing>(null);
  const sorted = (ranges: TimeRange[]) =>
    [...ranges].sort((a, b) => a.start.localeCompare(b.start));

  const submit = (range: TimeRange) => {
    const next =
      editing === "new"
        ? [...hours.ranges, range]
        : hours.ranges.map((r, i) => (editing && i === editing.index ? range : r));
    onRangesChange(sorted(next));
    setEditing(null);
  };

  const remove = (index: number) => {
    const next = hours.ranges.filter((_, i) => i !== index);
    if (next.length) onRangesChange(next);
    else onToggle(false);
    setEditing(null);
  };

  const editingIndex = editing && editing !== "new" ? editing.index : -1;
  const label = DAY_LABELS[day];

  return (
    <li className="flex flex-wrap items-start gap-x-4 gap-y-2 py-3 sm:flex-nowrap sm:items-center">
      <Checkbox
        checked={hours.enabled}
        onChange={(e) => {
          onToggle(e.target.checked);
          setEditing(null);
        }}
        label={label}
        className={cn(
          "text-small text-action w-36 shrink-0 gap-4 font-semibold",
          !hours.enabled && "text-content-secondary font-medium",
        )}
      />
      <div className="order-last flex min-w-0 basis-full flex-col gap-2 sm:order-none sm:flex-1 sm:basis-auto">
        {hours.enabled ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {hours.ranges.map((range, index) => (
                <button
                  key={`${range.start}-${range.end}`}
                  type="button"
                  onClick={() => setEditing({ index })}
                  aria-label={`Edit ${label} ${formatRange(range)}`}
                  className={cn(
                    "border-border-input bg-surface text-compact text-action hover:bg-surface-subtle rounded-sm border px-3 py-1.75 font-medium transition-colors",
                    editingIndex === index && "border-action border-2",
                  )}
                >
                  {formatRange(range)}
                </button>
              ))}
              {hours.ranges.length < MAX_RANGES_PER_DAY && editing !== "new" && (
                <button
                  type="button"
                  onClick={() => setEditing("new")}
                  aria-label={`Add hours on ${label}`}
                  className="bg-surface text-content-secondary hover:bg-surface-subtle hover:text-content grid size-9 place-items-center rounded-sm border transition-colors"
                >
                  <Plus className="size-4" aria-hidden />
                </button>
              )}
            </div>
            {editing && (
              <RangeEditor
                key={editing === "new" ? "new" : editingIndex}
                initial={
                  editing === "new" ? suggestRange(hours.ranges) : hours.ranges[editingIndex]
                }
                others={hours.ranges.filter((_, i) => i !== editingIndex)}
                isNew={editing === "new"}
                onSubmit={submit}
                onCancel={() => setEditing(null)}
                onRemove={() => remove(editingIndex)}
              />
            )}
          </>
        ) : (
          <span className="text-small text-content-tertiary">Unavailable</span>
        )}
      </div>
      <div className="ml-auto">
        <CopyHoursPopover source={day} weekly={weekly} onApply={onCopy} />
      </div>
    </li>
  );
}
