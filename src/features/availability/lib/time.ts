import type { TimeRange } from "../schemas/availability.schema";

export const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export const fromMinutes = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export const formatRange = ({ start, end }: TimeRange) =>
  `${formatTime(start)} – ${formatTime(end)}`;

export const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => fromMinutes(i * 30));

export const isTimeInUse = (time: string, ranges: TimeRange[]) =>
  ranges.some((r) => time >= r.start && time <= r.end);
