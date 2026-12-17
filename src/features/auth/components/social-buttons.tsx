"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/api-client";
import { authApi } from "../api/auth.api";
import { useAuthRedirect } from "../hooks/use-auth-redirect";
import type { SocialProvider } from "../schemas/auth.schema";

const PROVIDERS: { id: SocialProvider; label: string }[] = [
  { id: "google", label: "Sign in with Google" },
  { id: "apple", label: "Sign in with Apple" },
];

export function SocialButtons() {
  const redirect = useAuthRedirect();
  const mutation = useMutation({ mutationFn: authApi.social, onSuccess: redirect });

  return (
    <div className="flex flex-col gap-3">
      {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
      {PROVIDERS.map(({ id, label }) => (
        <Button
          key={id}
          variant="secondary"
          size="md"
          fullWidth
          className="h-12 rounded-md"
          loading={mutation.isPending && mutation.variables === id}
          disabled={mutation.isPending}
          onClick={() => mutation.mutate(id)}
        >
          <Image src={`/icons/${id}.svg`} alt="" width={20} height={20} />
          {label}
        </Button>
      ))}
    </div>
  );
}
