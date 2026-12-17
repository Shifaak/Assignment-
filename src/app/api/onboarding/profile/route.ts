import { routeForOnboarding } from "@/config/routes";
import { profileSchema } from "@/features/onboarding/schemas/onboarding.schema";
import { HttpError, route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const POST = route(
  { schema: profileSchema, auth: true, limit: { max: 20, windowMs: 60_000 } },
  async ({ body, userId }) => {
    if (!userRepo.byId(userId)?.hasAvatar)
      throw new HttpError(422, "photo_required", "A profile photo is required");
    if (userRepo.isUsernameTaken(body.username, userId))
      throw new HttpError(409, "username_taken", "This username is already taken.");
    const user = userRepo.update(userId, { ...body, onboarding: "website" });
    return { next: routeForOnboarding(user.onboarding) };
  },
);
