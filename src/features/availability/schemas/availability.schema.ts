import { z } from "zod";

export const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export const TIMEZONES = [
  "Asia/Kolkata",
  "Asia/Dubai",
  "Asia/Singapore",
  "Europe/London",
  "America/New_York",
  "America/Los_Angeles",
] as const;
export const BREAK_OPTIONS = [0, 5, 10, 15, 30] as const;
export const NOTICE_OPTIONS = [1, 2, 6, 12, 24, 48] as const;
export const WINDOW_OPTIONS = [7, 14, 30, 60, 90] as const;
export const MAX_RANGES_PER_DAY = 4;
export const NOTE_MAX_LENGTH = 60;

const time = z.string().regex(/^([01]\d|2[0-3]):(00|30)$/, "Invalid time");
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date");
const literalUnion = <T extends readonly number[]>(values: T) =>
  z.number().refine((v): v is T[number] => values.includes(v), "Invalid option");

export const timeRangeSchema = z
  .object({ start: time, end: time })
  .refine((r) => r.end > r.start, "End time must be after start time");

const dayHoursSchema = z
  .object({ enabled: z.boolean(), ranges: z.array(timeRangeSchema).max(MAX_RANGES_PER_DAY) })
  .superRefine((day, ctx) => {
    if (day.enabled && !day.ranges.length)
      ctx.addIssue({ code: "custom", message: "Add at least one time range" });
    const sorted = [...day.ranges].sort((a, b) => a.start.localeCompare(b.start));
    if (sorted.some((r, i) => i > 0 && r.start < sorted[i - 1].end)) {
      ctx.addIssue({ code: "custom", message: "Time ranges can't overlap" });
    }
  });

export const unavailableDaySchema = z
  .object({
    id: z.string().min(1).max(64),
    from: isoDate,
    to: isoDate,
    note: z.string().trim().max(NOTE_MAX_LENGTH).optional(),
  })
  .refine((d) => d.to >= d.from, "End date must be on or after start date");

export const availabilitySchema = z.object({
  timezone: z.enum(TIMEZONES),
  weekly: z.object(
    Object.fromEntries(DAYS.map((d) => [d, dayHoursSchema])) as Record<
      (typeof DAYS)[number],
      typeof dayHoursSchema
    >,
  ),
  unavailableDays: z.array(unavailableDaySchema).max(20),
  rules: z.object({
    breakMinutes: literalUnion(BREAK_OPTIONS),
    noticeHours: literalUnion(NOTICE_OPTIONS),
    windowDays: literalUnion(WINDOW_OPTIONS),
  }),
});

export type DayKey = (typeof DAYS)[number];
export type TimeRange = z.infer<typeof timeRangeSchema>;
export type DayHours = { enabled: boolean; ranges: TimeRange[] };
export type UnavailableDay = z.infer<typeof unavailableDaySchema>;
export type AvailabilitySettings = z.infer<typeof availabilitySchema>;
export type BookingRules = AvailabilitySettings["rules"];

export interface AvailabilityResponse {
  availability: AvailabilitySettings;
  barter: { eligible: boolean; followerLimit: number };
  bookingPage: { label: string; url: string };
}
