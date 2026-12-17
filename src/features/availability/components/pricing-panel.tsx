import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatRupees } from "@/features/bookings/lib/format";
import { PRICE_DURATIONS, PRICE_LIMITS, type PricingSettings } from "../schemas/pricing.schema";

interface PricingPanelProps {
  pricing: PricingSettings;
  onChange: (pricing: PricingSettings) => void;
}

const TYPES = [
  { key: "video", label: "Video call" },
  { key: "voice", label: "Voice call" },
] as const;

function priceError(value: number | null) {
  if (value === null) return undefined;
  if (value < PRICE_LIMITS.min) return `Min ${formatRupees(PRICE_LIMITS.min)}`;
  if (value > PRICE_LIMITS.max) return `Max ${formatRupees(PRICE_LIMITS.max)}`;
}

export function PricingPanel({ pricing, onChange }: PricingPanelProps) {
  return (
    <Card variant="outline" className="p-6">
      <h2 className="text-body font-semibold">Call prices</h2>
      <p className="text-small text-content-secondary mt-1">
        What each call costs. Leave a length empty if you don’t offer it. Prices apply to new
        bookings only.
      </p>
      <div className="mt-6 flex flex-col gap-6">
        {TYPES.map(({ key, label }) => (
          <fieldset key={key}>
            <legend className="text-small mb-3 font-semibold">{label}</legend>
            <div className="grid gap-4 sm:grid-cols-3">
              {PRICE_DURATIONS.map((minutes) => {
                const value = pricing[key][minutes];
                return (
                  <Input
                    key={minutes}
                    label={`${minutes} min`}
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="Not offered"
                    startAdornment="₹"
                    className="h-11 pl-9"
                    value={value === null ? "" : String(value)}
                    error={priceError(value)}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
                      onChange({
                        ...pricing,
                        [key]: { ...pricing[key], [minutes]: digits ? Number(digits) : null },
                      });
                    }}
                  />
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </Card>
  );
}
