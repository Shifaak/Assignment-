import type { AvailabilityResponse, AvailabilitySettings } from "../schemas/availability.schema";
import { BarterCard } from "./barter-card";
import { BookingRulesCard } from "./booking-rules-card";
import { UnavailableDaysCard } from "./unavailable-days-card";
import { WeeklyHoursCard } from "./weekly-hours-card";

interface AvailabilityPanelProps {
  availability: AvailabilitySettings;
  barter: AvailabilityResponse["barter"];
  onChange: (change: (current: AvailabilitySettings) => AvailabilitySettings) => void;
}

export function AvailabilityPanel({ availability, barter, onChange }: AvailabilityPanelProps) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
      <WeeklyHoursCard
        weekly={availability.weekly}
        onChange={(weekly) => onChange((a) => ({ ...a, weekly }))}
      />
      <div className="flex flex-col gap-4">
        <UnavailableDaysCard
          days={availability.unavailableDays}
          onAdd={(day) =>
            onChange((a) => ({
              ...a,
              unavailableDays: [...a.unavailableDays, day].sort((x, y) =>
                x.from.localeCompare(y.from),
              ),
            }))
          }
          onRemove={(id) =>
            onChange((a) => ({
              ...a,
              unavailableDays: a.unavailableDays.filter((d) => d.id !== id),
            }))
          }
        />
        <BookingRulesCard
          rules={availability.rules}
          onChange={(rules) => onChange((a) => ({ ...a, rules }))}
        />
        <BarterCard barter={barter} />
      </div>
    </div>
  );
}
