"use client";

import { ArrowUpRight, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function BookingLinkCard({ link }: { link: string }) {
  const copy = useCopyToClipboard("Booking link copied");

  return (
    <section className="animate-step-in rounded-card bg-surface flex flex-col gap-3 border p-5">
      <h2 className="text-small text-action font-semibold">Your booking link</h2>
      <p className="text-note text-content-secondary">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same
        hours and tell us who they are when booking.
      </p>
      <div className="rounded-button bg-surface-muted flex items-center gap-2 py-1.5 pr-1.5 pl-3">
        <Link2 className="size-3.5 shrink-0" aria-hidden />
        <span className="text-compact text-action min-w-0 flex-1 truncate font-medium">{link}</span>
        <Button variant="secondary" size="sm" onClick={() => copy(`https://${link}`)}>
          Copy
        </Button>
      </div>
      <a
        href={`https://${link}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-caption text-content inline-flex w-fit items-center gap-1 font-medium hover:underline"
      >
        <ArrowUpRight className="size-3" aria-hidden />
        Preview booking page
      </a>
    </section>
  );
}
