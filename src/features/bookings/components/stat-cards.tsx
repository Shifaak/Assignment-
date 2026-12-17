import { Radio, TrendingUp } from "lucide-react";
import type { BookingsOverview } from "../types";

/** Figma stat card: 7px radius, 10px padding, grey inner tile, 15/18/16px type. */
export function StatCards({ stats }: { stats: BookingsOverview["stats"] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-4 min-[520px]:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <li
          key={stat.label}
          className="animate-step-in rounded-stat border-border-stat bg-surface flex flex-col gap-5 border px-2.5 pt-2.5 pb-6"
        >
          <div className="rounded-chip-sm bg-stat-surface flex flex-col gap-0.75 p-1.5">
            <p className="text-medium text-stat-label flex items-center gap-1.25">
              <span className="rounded-chip-sm bg-violet-subtle grid place-items-center p-0.5">
                <Radio className="text-violet size-3.75" aria-hidden />
              </span>
              {stat.label}
            </p>
            <p className="text-stat-value pl-0.5 text-lg font-semibold">
              {stat.value.toLocaleString("en-IN")}
            </p>
          </div>
          <p className="text-body text-positive flex items-center gap-1">
            <TrendingUp className="size-4.25" aria-hidden />
            <span>
              <span className="font-medium">+{stat.delta}</span>{" "}
              <span className="text-stat-hint">from last week</span>
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}
