export const ROUTES = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  onboarding: {
    profile: "/onboarding/profile",
    website: "/onboarding/website",
  },
} as const;

export type OnboardingStep = "profile" | "website" | "done";

export const routeForOnboarding = (step: OnboardingStep) =>
  step === "done" ? ROUTES.dashboard : ROUTES.onboarding[step];

export const BOOKINGS_ROUTES = {
  root: "/bookings",
  settings: "/bookings/settings",
  past: "/bookings/past",
} as const;
