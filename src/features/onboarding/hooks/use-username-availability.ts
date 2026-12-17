import { useQuery } from "@tanstack/react-query";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { onboardingApi } from "../api/onboarding.api";
import { usernameSchema } from "../schemas/onboarding.schema";

export type UsernameStatus = "idle" | "checking" | "available" | "taken";

export function useUsernameAvailability(username: string): UsernameStatus {
  const debounced = useDebouncedValue(username.trim().toLowerCase());
  const valid = usernameSchema.safeParse(username).success;

  const { data, isFetching } = useQuery({
    queryKey: ["username-availability", debounced],
    queryFn: ({ signal }) => onboardingApi.checkUsername(debounced, signal),
    enabled: valid && usernameSchema.safeParse(debounced).success,
  });

  if (!valid) return "idle";
  if (debounced !== username.trim().toLowerCase() || isFetching || !data) return "checking";
  return data.available ? "available" : "taken";
}
