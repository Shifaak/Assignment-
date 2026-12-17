import { z } from "zod";

export const PRICE_DURATIONS = ["15", "30", "60"] as const;
export const PRICE_LIMITS = { min: 100, max: 50_000 } as const;

const price = z.number().int().min(PRICE_LIMITS.min).max(PRICE_LIMITS.max).nullable();
const durations = z.object({ "15": price, "30": price, "60": price });

export const pricingSchema = z.object({ video: durations, voice: durations });
export type PricingSettings = z.infer<typeof pricingSchema>;
