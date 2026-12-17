"use client";

import { useMutation } from "@tanstack/react-query";
import type { FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { useZodField } from "@/hooks/use-zod-field";
import { errorMessage } from "@/lib/api-client";
import { authApi } from "../api/auth.api";
import { useAuthRedirect } from "../hooks/use-auth-redirect";
import { PASSWORD_HINT, passwordSchema } from "../schemas/auth.schema";
import { IdentityChip } from "./identity-chip";
import { StepLayout } from "./step-layout";

interface SignupStepProps {
  email: string;
  onBack: () => void;
}

export function SignupStep({ email, onBack }: SignupStepProps) {
  const redirect = useAuthRedirect();
  const password = useZodField(passwordSchema);
  const mutation = useMutation({ mutationFn: authApi.register, onSuccess: redirect });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (password.valid) mutation.mutate({ email, password: password.value });
  };

  return (
    <StepLayout
      title="Create a password"
      description="You're creating a new Creators.app account."
      onBack={onBack}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <IdentityChip value={email} onEdit={onBack} />
        <PasswordInput
          {...password.inputProps}
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          autoFocus
          hint={PASSWORD_HINT}
          error={password.error}
        />
        {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
        <Button type="submit" fullWidth disabled={!password.valid} loading={mutation.isPending}>
          Create Account
        </Button>
      </form>
    </StepLayout>
  );
}
