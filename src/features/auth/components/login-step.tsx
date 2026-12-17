"use client";

import { useMutation } from "@tanstack/react-query";
import type { FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { useZodField } from "@/hooks/use-zod-field";
import { ApiError, errorMessage } from "@/lib/api-client";
import { authApi } from "../api/auth.api";
import { useAuthRedirect } from "../hooks/use-auth-redirect";
import { loginSchema } from "../schemas/auth.schema";
import { IdentityChip } from "./identity-chip";
import { StepLayout } from "./step-layout";

interface LoginStepProps {
  email: string;
  onBack: () => void;
  onForgot: () => void;
}

export function LoginStep({ email, onBack, onForgot }: LoginStepProps) {
  const redirect = useAuthRedirect();
  const password = useZodField(loginSchema.shape.password);
  const mutation = useMutation({ mutationFn: authApi.login, onSuccess: redirect });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (password.valid) mutation.mutate({ email, password: password.value });
  };

  const wrongPassword =
    mutation.error instanceof ApiError && mutation.error.code === "invalid_credentials";

  return (
    <StepLayout
      title="Enter your password"
      description="Welcome back to Creators.app."
      onBack={onBack}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <IdentityChip value={email} onEdit={onBack} />
        <PasswordInput
          {...password.inputProps}
          label="Password"
          autoComplete="current-password"
          autoFocus
          error={wrongPassword ? errorMessage(mutation.error) : undefined}
        />
        {mutation.isError && !wrongPassword && <Alert>{errorMessage(mutation.error)}</Alert>}
        <Button type="submit" fullWidth disabled={!password.valid} loading={mutation.isPending}>
          Log In
        </Button>
        <Button variant="link" onClick={onForgot} className="text-small self-end">
          Forgot password?
        </Button>
      </form>
    </StepLayout>
  );
}
