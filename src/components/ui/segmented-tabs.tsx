"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tab<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

interface SegmentedTabsProps<T extends string> {
  label: string;
  value: T;
  tabs: readonly Tab<T>[];
  onChange: (value: T) => void;
  className?: string;
}

/** Figma audience toggle: 4px padding, tabs 18×8, 14px text. */
export function SegmentedTabs<T extends string>({
  label,
  value,
  tabs,
  onChange,
  className,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn("bg-surface inline-flex gap-1 rounded-md border p-1", className)}
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          role="tab"
          type="button"
          aria-selected={tab.value === value}
          onClick={() => onChange(tab.value)}
          className={cn(
            "text-small flex items-center gap-2 rounded-sm px-4.5 py-2 transition-colors duration-200",
            tab.value === value
              ? "bg-action text-content-inverse font-semibold"
              : "text-content-secondary hover:text-content font-medium",
          )}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
