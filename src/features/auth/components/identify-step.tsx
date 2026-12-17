"use client";

import { useMutation } from "@tanstack/react-query";
import { Mail, Smartphone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { useZodField } from "@/hooks/use-zod-field";
import { errorMessage } from "@/lib/api-client";
import { authApi } from "../api/auth.api";
import { emailSchema, phoneSchema, type Identity } from "../schemas/auth.schema";
import { SocialButtons } from "./social-buttons";

interface IdentifyStepProps {
  onIdentified: (identity: Identity, exists: boolean) => void;
}

export function IdentifyStep({ onIdentified }: IdentifyStepProps) {
  const [type, setType] = useState<Identity["type"]>("email");
  const isEmail = type === "email";
  const email = useZodField(emailSchema);
  const phone = useZodField(phoneSchema);
  const field = isEmail ? email : phone;

  const mutation = useMutation({
    mutationFn: async (identity: Identity) => {
      if (identity.type === "email")
        return { identity, exists: (await authApi.identify(identity)).exists };
      await authApi.sendOtp(identity.value);
      return { identity, exists: true };
    },
    onSuccess: ({ identity, exists }) => onIdentified(identity, exists),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (field.data) mutation.mutate({ type, value: field.data } as Identity);
  };

  const toggle = () => {
    setType(isEmail ? "phone" : "email");
    mutation.reset();
  };

  return (
    <>
      <form
        onSubmit={submit}
        noValidate
        className="flex flex-col gap-6 px-6 pt-10 pb-8 sm:px-12 sm:pt-12"
      >
        <div className="flex flex-col items-center gap-6 text-center">
          <Logo />
          <div>
            <h1 className="text-subheading font-semibold">Welcome to Creators.app</h1>
            <p className="text-body text-content-secondary">Please sign in or sign up below.</p>
          </div>
        </div>
        <Input
          key={type}
          {...field.inputProps}
          label={isEmail ? "Email" : "Mobile number"}
          labelAction={
            <button
              type="button"
              onClick={toggle}
              className="text-small text-content-secondary hover:text-content flex items-center gap-1.5 font-semibold"
            >
              {isEmail ? (
                <Smartphone className="size-4" aria-hidden />
              ) : (
                <Mail className="size-4" aria-hidden />
              )}
              {isEmail ? "Use Mobile Number" : "Use Email"}
            </button>
          }
          type={isEmail ? "email" : "tel"}
          inputMode={isEmail ? "email" : "numeric"}
          autoComplete={isEmail ? "email" : "tel-national"}
          placeholder={isEmail ? "you@email.com" : "00000 00000"}
          startAdornment={isEmail ? undefined : "+91"}
          maxLength={isEmail ? 254 : 10}
          error={field.error}
        />
        {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
        <Button type="submit" fullWidth disabled={!field.valid} loading={mutation.isPending}>
          {isEmail ? "Continue with Email" : "Send Code"}
        </Button>
      </form>
      <div className="border-t px-6 py-8 sm:px-12 sm:pb-12">
        <SocialButtons />
      </div>
    </>
  );
}
