import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { ROUTES } from "@/config/routes";
import { AuthFlow } from "@/features/auth/components/auth-flow";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthShell closeHref={ROUTES.home}>
      <AuthFlow />
    </AuthShell>
  );
}
