"use client";

import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { OtpInput } from "@/components/ui/otp-input";
import { useCountdown } from "@/hooks/use-countdown";
import { ApiError, errorMessage } from "@/lib/api-client";
import { authApi } from "../api/auth.api";
import { useAuthRedirect } from "../hooks/use-auth-redirect";
import { StepLayout } from "./step-layout";

const OTP_LENGTH = 6;

export function OtpStep({ phone, onBack }: { phone: string; onBack: () => void }) {
  const redirect = useAuthRedirect();
  const [code, setCode] = useState("");
  const { remaining, restart } = useCountdown(30);

  const verify = useMutation({ mutationFn: authApi.verifyOtp, onSuccess: redirect });
  const resend = useMutation({
    mutationFn: () => authApi.sendOtp(phone),
    onSuccess: ({ resendIn }) => {
      setCode("");
      verify.reset();
      restart(resendIn);
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (code.length === OTP_LENGTH) verify.mutate({ phone, code });
  };

  const codeError =
    verify.error instanceof ApiError && verify.error.status !== 429
      ? verify.error.message
      : undefined;
  const otherError =
    verify.isError && !codeError ? errorMessage(verify.error) : errorMessage(resend.error);

  return (
    <StepLayout
      title="Enter verification code"
      description={`We sent a 6-digit code to +91 ${phone}.`}
      onBack={onBack}
    >
      <form onSubmit={submit} className="flex flex-col gap-6">
        <OtpInput
          value={code}
          onChange={setCode}
          length={OTP_LENGTH}
          error={codeError}
          disabled={verify.isPending}
        />
        {otherError && <Alert>{otherError}</Alert>}
        <p className="text-caption text-content-tertiary text-center">
          Didn&apos;t get a code?{" "}
          {remaining > 0 ? (
            <span className="text-content font-medium">
              Resend in 00:{String(remaining).padStart(2, "0")}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => resend.mutate()}
              disabled={resend.isPending}
              className="text-content font-semibold hover:underline"
            >
              Resend code
            </button>
          )}
        </p>
        <Button
          type="submit"
          fullWidth
          disabled={code.length < OTP_LENGTH}
          loading={verify.isPending}
        >
          Verify
        </Button>
      </form>
    </StepLayout>
  );
}
