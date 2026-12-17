import {
  DAYS,
  type AvailabilitySettings,
  type BookingRules,
  type DayHours,
  type DayKey,
  type TimeRange,
} from "../schemas/availability.schema";
import { fromMinutes, toMinutes } from "./time";

export const DAY_LABELS: Record<DayKey, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

export const DAY_SHORT: Record<DayKey, string> = {
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
  sun: "Sun",
};

export const RECOMMENDED_RULES: BookingRules = {
  breakMinutes: 15,
  noticeHours: 24,
  windowDays: 30,
};

export const hasSameHours = (a: DayHours, b: DayHours) =>
  a.enabled === b.enabled && JSON.stringify(a.ranges) === JSON.stringify(b.ranges);

export function suggestRange(ranges: TimeRange[]): TimeRange {
  const lastEnd = ranges.length ? Math.max(...ranges.map((r) => toMinutes(r.end))) : 9 * 60;
  const start = Math.min(lastEnd + 60, 22 * 60);
  return { start: fromMinutes(start), end: fromMinutes(Math.min(start + 120, 23 * 60 + 30)) };
}

export function defaultCopyTargets(weekly: AvailabilitySettings["weekly"], source: DayKey) {
  const differing = DAYS.filter(
    (d) => d !== source && weekly[d].enabled && !hasSameHours(weekly[d], weekly[source]),
  );
  const weekdays = differing.filter((d) => d !== "sat" && d !== "sun");
  return weekdays.length ? weekdays : differing;
}

export function copyHours(
  weekly: AvailabilitySettings["weekly"],
  source: DayKey,
  targets: DayKey[],
) {
  const next = { ...weekly };
  for (const day of targets)
    next[day] = { enabled: true, ranges: weekly[source].ranges.map((r) => ({ ...r })) };
  return next;
}
