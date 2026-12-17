import { User } from "lucide-react";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  alt?: string;
  /** Shown when there is no image, e.g. the first letter of a name. */
  initial?: string;
  className?: string;
}

export function Avatar({ src, alt = "", initial, className }: AvatarProps) {
  return (
    <span
      className={cn(
        "bg-surface-muted text-content-tertiary grid size-16 shrink-0 place-items-center overflow-hidden rounded-full",
        className,
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- blob URL preview, nothing to optimize
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : initial ? (
        <span aria-hidden className="text-small text-content-secondary font-semibold uppercase">
          {initial.charAt(0)}
        </span>
      ) : (
        <User className="size-1/2" aria-hidden />
      )}
    </span>
  );
}
