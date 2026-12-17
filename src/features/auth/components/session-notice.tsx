"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Alert } from "@/components/ui/alert";

function Notice() {
  return useSearchParams().has("expired") ? (
    <Alert variant="info">Your session has expired. Please sign in again.</Alert>
  ) : null;
}

export const SessionNotice = () => (
  <Suspense>
    <Notice />
  </Suspense>
);
