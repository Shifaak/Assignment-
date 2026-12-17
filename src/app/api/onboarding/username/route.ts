import { usernameSchema } from "@/features/onboarding/schemas/onboarding.schema";
import { HttpError, route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const GET = route(
  { auth: true, limit: { max: 60, windowMs: 60_000 } },
  async ({ req, userId }) => {
    const parsed = usernameSchema.safeParse(req.nextUrl.searchParams.get("username") ?? "");
    if (!parsed.success)
      throw new HttpError(422, "validation_error", parsed.error.issues[0].message);
    return { available: !userRepo.isUsernameTaken(parsed.data, userId) };
  },
);
