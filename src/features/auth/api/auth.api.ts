import { api } from "@/lib/api-client";
import type { Identity, SocialProvider } from "../schemas/auth.schema";

export interface AuthResult {
  next: string;
}

export const authApi = {
  identify: (identity: Identity) => api<{ exists: boolean }>("/auth/identify", { body: identity }),
  sendOtp: (phone: string) => api<{ resendIn: number }>("/auth/otp/send", { body: { phone } }),
  verifyOtp: (body: { phone: string; code: string }) =>
    api<AuthResult>("/auth/otp/verify", { body }),
  login: (body: { email: string; password: string }) => api<AuthResult>("/auth/login", { body }),
  register: (body: { email: string; password: string }) =>
    api<AuthResult>("/auth/register", { body }),
  requestPasswordReset: (email: string) => api<null>("/auth/password-reset", { body: { email } }),
  social: (provider: SocialProvider) => api<AuthResult>("/auth/social", { body: { provider } }),
  logout: () => api<null>("/auth/logout"),
};
