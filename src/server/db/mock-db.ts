import { randomUUID } from "node:crypto";
import type { OnboardingStep } from "@/config/routes";
import type { Identity } from "@/features/auth/schemas/auth.schema";
import type { SiteSettings } from "@/features/onboarding/schemas/onboarding.schema";
import { hashPassword } from "../auth/password";
import { persistedStore, withAutoSave } from "./persisted-store";

export interface User {
  id: string;
  email?: string;
  phone?: string;
  passwordHash?: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  hasAvatar?: boolean;
  onboarding: OnboardingStep;
  site?: SiteSettings;
}

interface Otp {
  code: string;
  expiresAt: number;
  attempts: number;
}

interface Store {
  users: Map<string, User>;
  otps: Map<string, Otp>;
}

const RESERVED_USERNAMES = ["admin", "creators", "support", "priya", "aanya"];

const createStore = (): Store => {
  const seed: User = {
    id: randomUUID(),
    email: "existing@example.com",
    phone: "+919876543210",
    passwordHash: hashPassword("Password@123"),
    firstName: "Existing",
    lastName: "Creator",
    username: "existing",
    onboarding: "done",
  };
  return { users: new Map([[seed.id, seed]]), otps: new Map() };
};

const { data: store, save } = persistedStore<Store>("auth", createStore);

const all = () => [...store.users.values()];

export const userRepo = withAutoSave(
  {
    byId: (id: string) => store.users.get(id) ?? null,
    byEmail: (email: string) => all().find((u) => u.email === email) ?? null,
    byPhone: (phone: string) => all().find((u) => u.phone === phone) ?? null,
    byIdentity: (identity: Identity) =>
      identity.type === "email"
        ? userRepo.byEmail(identity.value)
        : userRepo.byPhone(`+91${identity.value}`),
    isUsernameTaken: (username: string, exceptId?: string) =>
      RESERVED_USERNAMES.includes(username) ||
      all().some((u) => u.username === username && u.id !== exceptId),
    create: (data: Omit<User, "id" | "onboarding">) => {
      const user: User = { id: randomUUID(), onboarding: "profile", ...data };
      store.users.set(user.id, user);
      return user;
    },
    update: (id: string, data: Partial<User>) => {
      const user = { ...store.users.get(id)!, ...data };
      store.users.set(id, user);
      return user;
    },
  },
  save,
);

export const otpRepo = withAutoSave(
  {
    get: (phone: string) => store.otps.get(phone),
    set: (phone: string, otp: Otp) => store.otps.set(phone, otp),
    delete: (phone: string) => store.otps.delete(phone),
  },
  save,
);
