import type { Metadata } from "next";
import { Suspense } from "react";
import { WebsiteCustomizer } from "@/features/onboarding/components/website-customizer";
import { requireUser } from "@/server/auth/current-user";

export const metadata: Metadata = { title: "Your website" };

async function Customizer() {
  const user = await requireUser("website");
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
  return <WebsiteCustomizer name={name} username={user.username ?? ""} />;
}

export default function WebsitePage() {
  return (
    <main className="flex-1">
      <Suspense
        fallback={
          <div className="bg-surface-muted mx-auto mt-10 h-128 max-w-6xl animate-pulse rounded-lg" />
        }
      >
        <Customizer />
      </Suspense>
    </main>
  );
}
