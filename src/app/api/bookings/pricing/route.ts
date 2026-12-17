import { pricingSchema } from "@/features/availability/schemas/pricing.schema";
import { route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";

export const GET = route({ auth: true, limit: { max: 60, windowMs: 60_000 } }, async ({ userId }) =>
  bookingsRepo.pricing(userId),
);

export const PUT = route(
  { auth: true, schema: pricingSchema, limit: { max: 20, windowMs: 60_000 } },
  async ({ body, userId }) => bookingsRepo.savePricing(userId, body),
);
