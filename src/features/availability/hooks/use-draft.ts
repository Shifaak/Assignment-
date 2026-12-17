import { useState } from "react";

/** Edits `saved` locally without effects: `draft` is null until the user changes something. */
export function useDraft<T>(
  saved: T,
  isEqual: (a: T, b: T) => boolean = (a, b) => JSON.stringify(a) === JSON.stringify(b),
) {
  const [draft, setDraft] = useState<T | null>(null);
  const value = draft ?? saved;

  return {
    value,
    isDirty: draft !== null && !isEqual(draft, saved),
    update: (change: (current: T) => T) => setDraft((prev) => change(prev ?? saved)),
    discard: () => setDraft(null),
  };
}
