"use client";

import type { CSSProperties } from "react";
import { Toaster as Sonner } from "sonner";

/** Toasts are rendered by `notify` (lib/notify.tsx); this only positions them 32px above the bottom, centred. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      offset={32}
      style={{ "--width": "min(34rem, calc(100vw - 2rem))" } as CSSProperties}
      toastOptions={{ unstyled: true }}
    />
  );
}
