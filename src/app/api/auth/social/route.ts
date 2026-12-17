import { routeForOnboarding } from "@/config/routes";
import { socialSchema } from "@/features/auth/schemas/auth.schema";
import { setSession } from "@/server/auth/session-cookie";
import { route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const POST = route(
  { schema: socialSchema, limit: { max: 10, windowMs: 60_000 } },
  async ({ body }) => {
    const email = `${body.provider}.user@example.com`;
    const user = userRepo.byEmail(email) ?? userRepo.create({ email });
    await setSession(user.id);
    return { next: routeForOnboarding(user.onboarding) };
  },
);
