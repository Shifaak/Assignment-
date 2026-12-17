"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { errorMessage } from "@/lib/api-client";
import { onboardingApi } from "../api/onboarding.api";
import { useUsernameAvailability } from "../hooks/use-username-availability";
import { profileSchema, type ProfileValues } from "../schemas/onboarding.schema";
import { AvatarPicker } from "./avatar-picker";
import { buildUsernameSuggestions, UsernameSuggestions } from "./username-suggestions";

const HINTS = { checking: "Checking availability…", available: "Username is available" } as const;

export function ProfileForm() {
  const router = useRouter();
  const [photo, setPhoto] = useState<string | null>(null);
  const { register, handleSubmit, control, setValue, formState } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: { firstName: "", lastName: "", username: "" },
  });

  const [username, lastName] = useWatch({ control, name: ["username", "lastName"] });
  const status = useUsernameAvailability(username);
  const mutation = useMutation({
    mutationFn: onboardingApi.saveProfile,
    onSuccess: ({ next }) => router.replace(next),
  });

  const { errors, isValid } = formState;
  const taken = status === "taken";
  const usernameHint =
    status === "checking" || status === "available"
      ? HINTS[status]
      : `creators.app/${username || "username"}`;
  const photoWarning =
    isValid && status === "available" && !photo ? "A profile photo is required" : undefined;

  return (
    <form
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      noValidate
      className="flex flex-col gap-6"
    >
      <AvatarPicker preview={photo} onChange={setPhoto} warning={photoWarning} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          {...register("firstName")}
          label="First name"
          autoComplete="given-name"
          error={errors.firstName?.message}
        />
        <Input
          {...register("lastName")}
          label="Last name"
          autoComplete="family-name"
          error={errors.lastName?.message}
        />
      </div>
      <div className="flex flex-col gap-3">
        <Input
          {...register("username")}
          label="Username"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          hint={usernameHint}
          error={
            errors.username?.message ?? (taken ? "This username is already taken." : undefined)
          }
        />
        {taken && (
          <UsernameSuggestions
            suggestions={buildUsernameSuggestions(username.trim().toLowerCase(), lastName)}
            onPick={(value) =>
              setValue("username", value, { shouldValidate: true, shouldDirty: true })
            }
          />
        )}
      </div>
      {mutation.isError && <Alert>{errorMessage(mutation.error)}</Alert>}
      <Button
        type="submit"
        variant="brand"
        fullWidth
        loading={mutation.isPending}
        disabled={!isValid || status !== "available" || !photo}
      >
        Continue
      </Button>
    </form>
  );
}
