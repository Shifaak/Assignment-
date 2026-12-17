import { RefreshCw } from "lucide-react";
import { Button } from "./button";
import { errorMessage } from "@/lib/api-client";

interface ErrorStateProps {
  error: unknown;
  onRetry: () => void;
  retrying?: boolean;
}

/** Full-width error with a retry button, for failed data loads. */
export function ErrorState({ error, onRetry, retrying }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-3 py-24 text-center"
    >
      <h2 className="text-subheading font-semibold">We couldn’t load this page</h2>
      <p className="text-small text-content-secondary">
        {errorMessage(error) ?? "Something went wrong. Please try again."}
      </p>
      <Button size="md" variant="secondary" loading={retrying} onClick={onRetry}>
        <RefreshCw className="size-4" aria-hidden />
        Try again
      </Button>
    </div>
  );
}
