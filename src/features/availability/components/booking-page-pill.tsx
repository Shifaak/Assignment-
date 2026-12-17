"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

/** Figma floating booking link: 16/8 padding, 32px from the right edge. */
export function BookingPagePill({ label, url }: { label: string; url: string }) {
  const copy = useCopyToClipboard("Booking link copied");

  return (
    <div className="bg-surface fixed right-4 bottom-4 left-4 z-30 flex items-center gap-2.5 rounded-full border py-2 pr-2 pl-4 shadow-lg sm:right-8 sm:left-auto sm:max-w-sm">
      <Globe className="size-4 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-tiny text-content-secondary font-medium">Your booking page</p>
        <p className="text-compact text-action truncate font-semibold">{label}</p>
      </div>
      <Button variant="secondary" size="sm" className="rounded-full" onClick={() => copy(url)}>
        Copy
      </Button>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-action text-compact text-content-inverse hover:bg-action-hover inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-semibold transition-colors"
      >
        <ArrowUpRight className="size-3.5" aria-hidden />
        Open
      </a>
    </div>
  );
}
