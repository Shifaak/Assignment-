"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatRangeTile } from "../lib/dates";
import type { UnavailableDay } from "../schemas/availability.schema";
import { AddUnavailableDaysDialog } from "./add-unavailable-days-dialog";

interface UnavailableDaysCardProps {
  days: UnavailableDay[];
  onAdd: (day: UnavailableDay) => void;
  onRemove: (id: string) => void;
}

/** Side cards share one spec: 20px padding, 14px radius, 15px title, 12px copy. */
export function UnavailableDaysCard({ days, onAdd, onRemove }: UnavailableDaysCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <Card variant="outline" className="flex flex-col gap-3 p-5">
      <h2 className="text-medium text-action font-semibold">Unavailable days</h2>
      <p className="text-caption text-content-secondary">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>
      {days.length > 0 && (
        <ul className="flex flex-col gap-2">
          {days.map((day) => {
            const tile = formatRangeTile(day.from, day.to);
            return (
              <li
                key={day.id}
                className="animate-fade-in rounded-button bg-surface-muted flex items-center gap-3 px-3 py-2.5"
              >
                <span className="flex min-w-11 shrink-0 flex-col items-center font-semibold whitespace-nowrap">
                  <span className="text-micro text-content-muted">{tile.month}</span>
                  <span className="text-medium text-action">{tile.days}</span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-compact text-action truncate font-semibold">
                    {day.note || "Unavailable"}
                  </span>
                  <span className="text-caption text-content-secondary">Unavailable all day</span>
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(day.id)}
                  aria-label={`Remove ${day.note || "unavailable days"}`}
                  className="text-content-muted hover:text-content grid size-6 place-items-center rounded-sm transition-colors"
                >
                  <X className="size-3.5" aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <Button variant="secondary" size="sm" fullWidth onClick={() => setOpen(true)}>
        Add unavailable days
      </Button>
      <AddUnavailableDaysDialog
        open={open}
        existing={days}
        onClose={() => setOpen(false)}
        onAdd={onAdd}
      />
    </Card>
  );
}
