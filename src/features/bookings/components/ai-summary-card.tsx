import { ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function AiSummaryCard({ brands }: { brands: string[] }) {
  if (!brands.length) return null;
  const names =
    brands.length > 1 ? `${brands.slice(0, -1).join(", ")} and ${brands.at(-1)}` : brands[0];

  return (
    <Link
      href="/brands-work"
      className="animate-step-in bg-surface text-compact hover:bg-surface-subtle flex items-center gap-3 rounded-md border px-4 py-3 transition-colors"
    >
      <Sparkles className="size-4 shrink-0" aria-hidden />
      <span className="text-action min-w-0 flex-1 font-medium">
        Your AI agent spoke with {brands.length} {brands.length === 1 ? "brand" : "brands"} —{" "}
        {names}
      </span>
      <span className="text-action inline-flex items-center gap-1 font-semibold">
        View all
        <ChevronRight className="size-3" aria-hidden />
      </span>
    </Link>
  );
}
