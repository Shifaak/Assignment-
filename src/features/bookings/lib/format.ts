import { DISPLAY_TIMEZONE } from "../constants";
import type { CallType } from "../types";

const tz = { timeZone: DISPLAY_TIMEZONE } as const;
const MINUTE = 60_000;

const timeParts = (date: Date) => {
  const parts = new Intl.DateTimeFormat("en-IN", {
    ...tz,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { clock: `${get("hour")}:${get("minute")}`, meridiem: get("dayPeriod").toUpperCase() };
};

export function formatClock(value: string | number) {
  const { clock, meridiem } = timeParts(new Date(value));
  return `${clock} ${meridiem}`;
}

export const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export function formatTimeRange(startsAt: string, endsAt: string) {
  const start = timeParts(new Date(startsAt));
  const end = timeParts(new Date(endsAt));
  return start.meridiem === end.meridiem
    ? `${start.clock} – ${end.clock} ${end.meridiem}`
    : `${start.clock} ${start.meridiem} – ${end.clock} ${end.meridiem}`;
}

export const formatDay = (
  iso: string,
  options: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" },
) => new Intl.DateTimeFormat("en-US", { ...tz, ...options }).format(new Date(iso));

const dayKey = (ms: number) => new Intl.DateTimeFormat("en-CA", tz).format(new Date(ms));
export const isSameDay = (iso: string, now: number) => dayKey(Date.parse(iso)) === dayKey(now);

export const formatWhen = (startsAt: string, endsAt: string) =>
  `${formatDay(startsAt)} · ${formatTimeRange(startsAt, endsAt)}`;

export const formatRelativeDay = (iso: string, now: number) =>
  isSameDay(iso, now) ? `Today · ${formatClock(iso)}` : formatDay(iso);

export function dateTile(iso: string, now: number) {
  const date = new Date(iso);
  return {
    label: isSameDay(iso, now) ? "TODAY" : formatDay(iso, { weekday: "short" }).toUpperCase(),
    day: Number(new Intl.DateTimeFormat("en-US", { ...tz, day: "numeric" }).format(date)),
    isToday: isSameDay(iso, now),
  };
}

export function formatDuration(ms: number) {
  const totalMinutes = Math.max(0, Math.ceil(ms / MINUTE));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours >= 24) return `${Math.floor(hours / 24)}d`;
  if (hours) return minutes ? `${hours}h ${minutes}m` : `${hours}h`;
  return `${minutes} min`;
}

export function respondInLabel(respondBy: string, now: number) {
  const hours = Math.ceil((Date.parse(respondBy) - now) / (60 * MINUTE));
  return hours >= 1
    ? `Respond in ${hours}h`
    : `Respond in ${formatDuration(Date.parse(respondBy) - now)}`;
}

export const callTypeLabel = (type: CallType, minutes: number) =>
  `${type === "video" ? "Video" : "Voice"} · ${minutes} min`;

export const callSummary = (call: {
  startsAt: string;
  endsAt: string;
  type: CallType;
  minutes: number;
  price: number;
}) =>
  `${formatTimeRange(call.startsAt, call.endsAt)} · ${callTypeLabel(call.type, call.minutes)} · ${formatRupees(call.price)}`;

export const firstName = (name: string) => name.split(" ")[0];
