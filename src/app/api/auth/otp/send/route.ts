import { z } from "zod";
import { phoneSchema } from "@/features/auth/schemas/auth.schema";
import { route } from "@/server/api/route";
import { otpRepo } from "@/server/db/mock-db";

const MOCK_OTP = "123456";
const OTP_RESEND_SECONDS = 30;

export const POST = route(
  { schema: z.object({ phone: phoneSchema }), limit: { max: 5, windowMs: 60_000 } },
  async ({ body }) => {
    otpRepo.set(body.phone, { code: MOCK_OTP, expiresAt: Date.now() + 5 * 60_000, attempts: 0 });
    return { resendIn: OTP_RESEND_SECONDS };
  },
);
