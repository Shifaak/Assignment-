import { z } from "zod";
import { emailSchema } from "@/features/auth/schemas/auth.schema";
import { route } from "@/server/api/route";

export const POST = route(
  { schema: z.object({ email: emailSchema }), limit: { max: 3, windowMs: 60_000 } },
  async () => null,
);
