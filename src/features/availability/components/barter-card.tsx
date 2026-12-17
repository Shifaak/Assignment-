import { Card } from "@/components/ui/card";
import type { AvailabilityResponse } from "../schemas/availability.schema";

export function BarterCard({ barter }: { barter: AvailabilityResponse["barter"] }) {
  return (
    <Card variant="outline" className="flex flex-col gap-2.5 p-5">
      <h2 className="text-medium text-action font-semibold">Barter collaborations</h2>
      <p className="text-caption text-content-secondary">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your
        Instagram follower count.
      </p>
      <p className="text-compact text-action flex items-start gap-2 font-semibold">
        <span aria-hidden className="bg-action mt-1.25 size-2 shrink-0 rounded-full" />
        {barter.eligible ? "Available to you" : "Not available to you"} — under{" "}
        {barter.followerLimit.toLocaleString("en-IN")} Instagram followers
      </p>
      <p className="text-caption text-content-secondary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </Card>
  );
}
