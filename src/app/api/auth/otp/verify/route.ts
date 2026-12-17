import { routeForOnboarding } from "@/config/routes";
import { verifyOtpSchema } from "@/features/auth/schemas/auth.schema";
import { setSession } from "@/server/auth/session-cookie";
import { HttpError, route } from "@/server/api/route";
import { otpRepo, userRepo } from "@/server/db/mock-db";

const MAX_ATTEMPTS = 5;

export const POST = route(
  { schema: verifyOtpSchema, limit: { max: 15, windowMs: 15 * 60_000 } },
  async ({ body }) => {
    const otp = otpRepo.get(body.phone);
    if (!otp || otp.expiresAt < Date.now())
      throw new HttpError(410, "otp_expired", "This code has expired. Request a new one.");
    if (otp.attempts >= MAX_ATTEMPTS)
      throw new HttpError(429, "otp_locked", "Too many wrong codes. Request a new one.");
    if (otp.code !== body.code) {
      otpRepo.set(body.phone, { ...otp, attempts: otp.attempts + 1 });
      throw new HttpError(401, "invalid_otp", "That code didn't match. Try again.");
    }

    otpRepo.delete(body.phone);
    const phone = `+91${body.phone}`;
    const user = userRepo.byPhone(phone) ?? userRepo.create({ phone });
    await setSession(user.id);
    return { next: routeForOnboarding(user.onboarding) };
  },
);
