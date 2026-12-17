"use client";

import { useMutation } from "@tanstack/react-query";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/api-client";
import { authApi } from "../api/auth.api";
import { IdentityChip } from "./identity-chip";
import { StepLayout } from "./step-layout";

interface ForgotProps {
  email: string;
  onBack: () => void;
}

export function ForgotPasswordStep({
  email,
  onBack,
  onSent,
}: ForgotProps & { onSent: () => void }) {
  const mutation = useMutation({ mutationFn: authApi.requestPasswordReset, onSuccess: onSent });

  return (
    <StepLayout
      title="Reset your password"
      description="We'll send a reset link to the email above."
      onBack={onBack}
    >
      <div className="flex flex-col gap-4">
        <IdentityChip value={email} onEdit={onBack} />
        {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
        <Button fullWidth loading={mutation.isPending} onClick={() => mutation.mutate(email)}>
          Send Reset Link
        </Button>
      </div>
    </StepLayout>
  );
}

export function ResetSentStep({ email, onBack }: ForgotProps) {
  const resend = useMutation({ mutationFn: authApi.requestPasswordReset });

  return (
    <StepLayout
      title="Check your inbox"
      description={`We've sent a password reset link to ${email}.`}
      onBack={onBack}
    >
      <div className="flex flex-col gap-4">
        <IdentityChip value={email} onEdit={onBack} />
        {resend.isSuccess && <Alert variant="success">Reset link sent again.</Alert>}
        {resend.isError && <Alert>{errorMessage(resend.error)}</Alert>}
        <Button fullWidth onClick={onBack}>
          Back to Log In
        </Button>
        <p className="text-caption text-content-tertiary">
          Didn&apos;t get it?{" "}
          <button
            type="button"
            disabled={resend.isPending}
            onClick={() => resend.mutate(email)}
            className="text-content font-semibold hover:underline"
          >
            Resend link
          </button>
        </p>
      </div>
    </StepLayout>
  );
}
