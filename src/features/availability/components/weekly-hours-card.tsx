import { ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { DAYS, type AvailabilitySettings } from "../schemas/availability.schema";
import { DayRow } from "./day-row";

interface WeeklyHoursCardProps {
  weekly: AvailabilitySettings["weekly"];
  onChange: (weekly: AvailabilitySettings["weekly"]) => void;
}

/** Figma weekly-hours card: 24px padding, 14px radius, 16px title, 13px copy. */
export function WeeklyHoursCard({ weekly, onChange }: WeeklyHoursCardProps) {
  return (
    <Card variant="outline" className="flex flex-col gap-4.5 p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-body text-action font-semibold">Weekly hours</h2>
        <p className="text-compact text-content-secondary leading-4.5">
          Set when you’re free. Fans and brands book from these hours — you approve every request.
          Brand calls follow your AI agent’s hours while it’s on.
        </p>
      </div>
      <ul className="divide-y" aria-label="Hours per weekday">
        {DAYS.map((day) => (
          <DayRow
            key={day}
            day={day}
            hours={weekly[day]}
            weekly={weekly}
            onToggle={(enabled) =>
              onChange({
                ...weekly,
                [day]: {
                  enabled,
                  ranges:
                    enabled && !weekly[day].ranges.length
                      ? [{ start: "10:00", end: "18:00" }]
                      : weekly[day].ranges,
                },
              })
            }
            onRangesChange={(ranges) => onChange({ ...weekly, [day]: { enabled: true, ranges } })}
            onCopy={onChange}
          />
        ))}
      </ul>
      <p className="rounded-button bg-surface-muted text-caption text-content flex items-start gap-3 px-4 py-3.5 leading-4.5">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <span>
          Changes to your hours only apply to new bookings — calls already booked won’t change.
          Every request needs your approval, and unanswered requests expire after 48h or 2h before
          the call.
        </span>
      </p>
    </Card>
  );
}
