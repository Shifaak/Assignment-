import { Check, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface NotifyOptions {
  action?: { label: string; onClick: () => void };
  duration?: number;
}

/** Figma toast: 12px radius, 16×12 padding, 13px medium text; sizes to its content and centres itself. */
function show(
  message: string,
  tone: "success" | "error",
  { action, duration }: NotifyOptions = {},
) {
  const Icon = tone === "success" ? Check : TriangleAlert;
  return toast.custom(
    (id) => (
      <div
        role={tone === "error" ? "alert" : "status"}
        className={cn(
          "animate-toast-in text-compact text-content-inverse mx-auto flex w-fit max-w-full items-center gap-3 rounded-md px-4 py-3 font-medium shadow-lg",
          tone === "success" ? "bg-success-solid" : "bg-danger",
        )}
      >
        <Icon className="size-4 shrink-0" aria-hidden />
        <span>{message}</span>
        {action && (
          <button
            type="button"
            className="font-bold whitespace-nowrap"
            onClick={() => {
              action.onClick();
              toast.dismiss(id);
            }}
          >
            {action.label}
          </button>
        )}
      </div>
    ),
    { duration: duration ?? (tone === "success" ? 5000 : 6000) },
  );
}

export const notify = {
  success: (message: string, options?: NotifyOptions) => show(message, "success", options),
  error: (message: string, options?: NotifyOptions) => show(message, "error", options),
};
