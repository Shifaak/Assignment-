import { z } from "zod";

const schema = z.object({
  SESSION_SECRET: z.string().min(32, "SESSION_SECRET must be 32+ characters"),
});

let cached: z.infer<typeof schema> | undefined;

export const serverEnv = () => (cached ??= schema.parse(process.env));
