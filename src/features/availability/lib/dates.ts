const parts = (iso: string) => iso.split("-").map(Number) as [number, number, number];

export const parseDate = (iso: string) => {
  const [y, m, d] = parts(iso);
  return new Date(y, m - 1, d);
};

export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", options).format(date);

export const dayCount = (from: string, to: string) =>
  Math.round((parseDate(to).getTime() - parseDate(from).getTime()) / 86_400_000) + 1;

export function formatRangeTile(from: string, to: string) {
  const start = parseDate(from);
  const end = parseDate(to);
  const sameMonth = start.getMonth() === end.getMonth();
  return {
    month: format(start, { month: "short" }).toUpperCase(),
    days:
      from === to
        ? `${start.getDate()}`
        : sameMonth
          ? `${start.getDate()}–${end.getDate()}`
          : `${start.getDate()}–${format(end, { month: "short" })} ${end.getDate()}`,
  };
}

export const formatLongDay = (iso: string) =>
  format(parseDate(iso), { weekday: "short", month: "short", day: "numeric" });
export const formatMonthDay = (iso: string) =>
  format(parseDate(iso), { month: "short", day: "numeric" });
