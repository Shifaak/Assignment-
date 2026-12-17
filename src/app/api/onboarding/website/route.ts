import { ROUTES } from "@/config/routes";
import { siteSettingsSchema } from "@/features/onboarding/schemas/onboarding.schema";
import { route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const POST = route(
  { schema: siteSettingsSchema, auth: true, limit: { max: 20, windowMs: 60_000 } },
  async ({ body, userId }) => {
    userRepo.update(userId, { site: body, onboarding: "done" });
    return { next: ROUTES.dashboard };
  },
);
