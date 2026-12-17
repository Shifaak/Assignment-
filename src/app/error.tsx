"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-heading font-semibold">Something went wrong</h1>
      <p className="text-content-secondary">An unexpected error occurred. Please try again.</p>
      <Button size="md" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
