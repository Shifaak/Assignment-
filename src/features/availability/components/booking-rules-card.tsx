import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { RECOMMENDED_RULES } from "../lib/hours";
import {
  BREAK_OPTIONS,
  NOTICE_OPTIONS,
  WINDOW_OPTIONS,
  type BookingRules,
} from "../schemas/availability.schema";

interface BookingRulesCardProps {
  rules: BookingRules;
  onChange: (rules: BookingRules) => void;
}

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

const FIELDS = [
  {
    key: "breakMinutes",
    label: "Break between calls",
    options: BREAK_OPTIONS,
    format: (n: number) => `${n} min`,
  },
  {
    key: "noticeHours",
    label: "Notice before a booking",
    options: NOTICE_OPTIONS,
    format: (n: number) => plural(n, "hour"),
  },
  {
    key: "windowDays",
    label: "Book up to",
    options: WINDOW_OPTIONS,
    format: (n: number) => `${n} days ahead`,
  },
] as const;

export function BookingRulesCard({ rules, onChange }: BookingRulesCardProps) {
  const isRecommended = JSON.stringify(rules) === JSON.stringify(RECOMMENDED_RULES);

  return (
    <Card variant="outline" className="flex flex-col gap-3.5 p-5">
      <h2 className="text-medium text-action font-semibold">Booking rules</h2>
      <p className="text-caption text-content-secondary">
        Recommended settings — most creators keep these.
      </p>
      {FIELDS.map(({ key, label, options, format }) => (
        <div
          key={key}
          className="text-compact text-content flex items-center justify-between gap-2.5 font-medium"
        >
          <span>{label}</span>
          <Select
            label={label}
            value={String(rules[key])}
            onValueChange={(value) => onChange({ ...rules, [key]: Number(value) })}
            options={options.map((option) => ({ value: String(option), label: format(option) }))}
          />
        </div>
      ))}
      <button
        type="button"
        disabled={isRecommended}
        onClick={() => onChange(RECOMMENDED_RULES)}
        className={cn(
          "text-caption w-fit font-semibold transition-colors",
          isRecommended ? "text-content-muted cursor-default" : "text-content hover:underline",
        )}
      >
        {isRecommended ? "Reset" : "Reset to recommended"}
      </button>
    </Card>
  );
}
