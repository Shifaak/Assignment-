import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Please enter a valid email address."));
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number");
export const otpSchema = z.string().regex(/^\d{6}$/, "Enter the 6-digit code");

export const PASSWORD_ERROR =
  "Password must be 8+ characters and include a letter, a number, and a symbol";
export const PASSWORD_HINT = "Use 8+ characters with a mix of letters, numbers & symbols.";
export const passwordSchema = z
  .string()
  .max(128)
  .refine(
    (p) => p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p),
    PASSWORD_ERROR,
  );

export const identitySchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("email"), value: emailSchema }),
  z.object({ type: z.literal("phone"), value: phoneSchema }),
]);

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password").max(128),
});
export const registerSchema = z.object({ email: emailSchema, password: passwordSchema });
export const verifyOtpSchema = z.object({ phone: phoneSchema, code: otpSchema });
export const socialSchema = z.object({ provider: z.enum(["google", "apple"]) });

export type Identity = z.infer<typeof identitySchema>;
export type SocialProvider = z.infer<typeof socialSchema>["provider"];
