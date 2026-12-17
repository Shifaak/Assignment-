import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/layout/auth-shell";
import { Card } from "@/components/ui/card";
import { ProfileForm } from "@/features/onboarding/components/profile-form";
import { requireUser } from "@/server/auth/current-user";

export const metadata: Metadata = { title: "Complete your profile" };

async function Guard() {
  await requireUser("profile");
  return <ProfileForm />;
}

export default function ProfilePage() {
  return (
    <AuthShell>
      <Card className="animate-step-in w-full max-w-md p-6 sm:p-8">
        <header className="mb-6 text-center">
          <h1 className="text-heading font-semibold">Complete your profile</h1>
          <p className="text-small text-content-secondary">This is how fans will see you.</p>
        </header>
        <Suspense fallback={<div className="bg-surface-muted h-80 animate-pulse rounded-md" />}>
          <Guard />
        </Suspense>
      </Card>
    </AuthShell>
  );
}
