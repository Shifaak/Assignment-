import { route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";

export const GET = route({ auth: true, limit: { max: 60, windowMs: 60_000 } }, async ({ userId }) =>
  bookingsRepo.past(userId),
);
