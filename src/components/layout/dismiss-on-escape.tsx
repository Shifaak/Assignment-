"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function DismissOnEscape({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && router.push(href);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [href, router]);

  return null;
}
