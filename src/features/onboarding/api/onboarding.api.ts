import { api } from "@/lib/api-client";
import type { AuthResult } from "@/features/auth/api/auth.api";
import type { ProfileValues, SiteSettings } from "../schemas/onboarding.schema";

export const onboardingApi = {
  saveProfile: (body: ProfileValues) => api<AuthResult>("/onboarding/profile", { body }),
  checkUsername: (username: string, signal?: AbortSignal) =>
    api<{ available: boolean }>(`/onboarding/username?username=${encodeURIComponent(username)}`, {
      method: "GET",
      signal,
    }),
  uploadAvatar: (blob: Blob) => {
    const body = new FormData();
    body.append("file", blob, "avatar.jpg");
    return api<null>("/onboarding/avatar", { body });
  },
  saveWebsite: (body: Partial<SiteSettings>) => api<AuthResult>("/onboarding/website", { body }),
};
