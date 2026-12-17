import { cache } from "react";
import { redirect } from "next/navigation";
import { ROUTES, routeForOnboarding, type OnboardingStep } from "@/config/routes";
import { userRepo } from "../db/mock-db";
import { getSessionUserId } from "./session-cookie";

export const getCurrentUser = cache(async () => {
  const id = await getSessionUserId();
  return id ? userRepo.byId(id) : null;
});

export async function requireUser(step: OnboardingStep) {
  const user = await getCurrentUser();
  if (!user) redirect(`${ROUTES.login}?expired=1`);
  if (user.onboarding !== step) redirect(routeForOnboarding(user.onboarding));
  return user;
}
