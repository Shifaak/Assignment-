import { route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";

export const POST = route(
  { auth: true, limit: { max: 10, windowMs: 60_000 } },
  async ({ userId }) => ({
    cancelled: bookingsRepo.cancelUpcoming(userId),
  }),
);
