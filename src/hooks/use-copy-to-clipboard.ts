import { useCallback } from "react";
import { notify } from "@/lib/notify";

/** Copies text and reports the result with a toast. */
export function useCopyToClipboard(successMessage = "Copied") {
  return useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        notify.success(successMessage);
      } catch {
        notify.error("Couldn't copy. Please copy it manually.");
      }
    },
    [successMessage],
  );
}
