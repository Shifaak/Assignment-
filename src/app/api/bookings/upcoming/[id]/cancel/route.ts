import { idSchema } from "@/features/bookings/schemas/bookings.schema";
import { HttpError, route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";

export const POST = route(
  { auth: true, limit: { max: 30, windowMs: 60_000 } },
  async ({ userId, params }) => {
    const count = idSchema.safeParse(params.id).success
      ? bookingsRepo.cancelUpcoming(userId, params.id)
      : 0;
    if (!count) throw new HttpError(404, "not_found", "This call no longer exists.");
    return { cancelled: count };
  },
);
