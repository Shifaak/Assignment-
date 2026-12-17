import { z } from "zod";

export const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
] as const;
export const DECLINE_MESSAGE_MAX = 300;

export const declineSchema = z.object({
  reason: z.enum(DECLINE_REASONS),
  message: z.string().trim().max(DECLINE_MESSAGE_MAX).optional(),
  sendBookingLink: z.boolean(),
});

export const idSchema = z.uuid();
export type DeclineInput = z.infer<typeof declineSchema>;
