"use client";

import { Check, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Select, type SelectOption } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { formatTime, fromMinutes, isTimeInUse, TIME_OPTIONS, toMinutes } from "../lib/time";
import type { TimeRange } from "../schemas/availability.schema";

interface RangeEditorProps {
  initial: TimeRange;
  /** The day's other ranges, used to grey out times that are taken. */
  others: TimeRange[];
  isNew: boolean;
  onSubmit: (range: TimeRange) => void;
  onCancel: () => void;
  onRemove?: () => void;
}

const IN_USE_NOTE = "Times already in your hours are greyed out.";
const iconButton = "grid size-8 place-items-center rounded-sm transition-colors";

const toOptions = (times: string[], isDisabled: (time: string) => boolean): SelectOption[] =>
  times.map((time) => ({
    value: time,
    label: formatTime(time),
    disabled: isDisabled(time),
    hint: "In use",
  }));

/** Inline "+ Add hours" editor from the C25 frame. */
export function RangeEditor({
  initial,
  others,
  isNew,
  onSubmit,
  onCancel,
  onRemove,
}: RangeEditorProps) {
  const [range, setRange] = useState(initial);
  const nextStart =
    others
      .map((r) => r.start)
      .filter((s) => s > range.start)
      .sort()[0] ?? "24:00";

  const setStart = (start: string) =>
    setRange((r) =>
      r.end > start
        ? { ...r, start }
        : { start, end: fromMinutes(Math.min(toMinutes(start) + 60, 23 * 60 + 30)) },
    );

  return (
    <div className="animate-fade-in bg-surface-muted flex flex-wrap items-center gap-2 rounded-md p-1.5">
      <Select
        variant="compact"
        label="Start time"
        value={range.start}
        onValueChange={setStart}
        options={toOptions(TIME_OPTIONS.slice(0, -1), (t) => isTimeInUse(t, others))}
        footer={IN_USE_NOTE}
      />
      <span aria-hidden className="text-content-secondary">
        –
      </span>
      <Select
        variant="compact"
        label="End time"
        value={range.end}
        onValueChange={(end) => setRange((r) => ({ ...r, end }))}
        options={toOptions(TIME_OPTIONS.slice(1), (t) => t <= range.start || t > nextStart)}
        footer={IN_USE_NOTE}
      />
      <button
        type="button"
        onClick={() => onSubmit(range)}
        aria-label="Save time range"
        className={cn(iconButton, "bg-action text-content-inverse hover:bg-action-hover")}
      >
        <Check className="size-4" aria-hidden />
      </button>
      {isNew ? (
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel"
          className={cn(iconButton, "text-content-secondary hover:bg-border")}
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove time range"
          className={cn(iconButton, "text-danger hover:bg-danger-subtle")}
        >
          <Trash2 className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
