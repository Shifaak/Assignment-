import { identitySchema } from "@/features/auth/schemas/auth.schema";
import { route } from "@/server/api/route";
import { userRepo } from "@/server/db/mock-db";

export const POST = route(
  { schema: identitySchema, limit: { max: 20, windowMs: 60_000 } },
  async ({ body }) => ({
    exists: !!userRepo.byIdentity(body),
  }),
);
