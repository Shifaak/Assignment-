import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <span
    aria-hidden
    className={cn(
      "bg-action text-heading text-content-inverse grid size-18 place-items-center rounded-full font-semibold",
      className,
    )}
  >
    C
  </span>
);
