import { Phone, Video } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { callTypeLabel } from "../lib/format";
import type { CallType } from "../types";

export const CallTypeIcon = ({ type, className }: { type: CallType; className?: string }) => {
  const Icon = type === "video" ? Video : Phone;
  return <Icon aria-hidden className={cn("size-3", className)} />;
};

export const CallerAvatar = ({ name, className }: { name: string; className?: string }) => (
  <Avatar initial={name} className={cn("bg-surface-muted text-tiny size-6", className)} />
);

export const CallTypeLabel = ({
  type,
  minutes,
  className,
}: {
  type: CallType;
  minutes: number;
  className?: string;
}) => (
  <span
    className={cn("text-tiny text-content inline-flex items-center gap-1.5 font-medium", className)}
  >
    <CallTypeIcon type={type} />
    {callTypeLabel(type, minutes)}
  </span>
);
