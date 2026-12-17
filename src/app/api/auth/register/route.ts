import { routeForOnboarding } from "@/config/routes";
import { registerSchema } from "@/features/auth/schemas/auth.schema";
import { hashPassword } from "@/server/auth/password";
import { setSession } from "@/server/auth/session-cookie";
import { HttpError, route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const POST = route(
  { schema: registerSchema, limit: { max: 5, windowMs: 15 * 60_000 } },
  async ({ body }) => {
    if (userRepo.byEmail(body.email))
      throw new HttpError(409, "account_exists", "An account with this email already exists.");

    const user = userRepo.create({ email: body.email, passwordHash: hashPassword(body.password) });
    await setSession(user.id);
    return { next: routeForOnboarding(user.onboarding) };
  },
);
