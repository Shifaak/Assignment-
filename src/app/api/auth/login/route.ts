import { routeForOnboarding } from "@/config/routes";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import { verifyPassword } from "@/server/auth/password";
import { setSession } from "@/server/auth/session-cookie";
import { HttpError, route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const POST = route(
  { schema: loginSchema, limit: { max: 10, windowMs: 15 * 60_000 } },
  async ({ body }) => {
    const user = userRepo.byEmail(body.email);
    const valid = verifyPassword(body.password, user?.passwordHash);
    if (!user || !valid)
      throw new HttpError(401, "invalid_credentials", "Incorrect password. Please try again.");

    await setSession(user.id);
    return { next: routeForOnboarding(user.onboarding) };
  },
);
