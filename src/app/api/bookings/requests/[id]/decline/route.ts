import { declineSchema, idSchema } from "@/features/bookings/schemas/bookings.schema";
import { HttpError, route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";

export const POST = route(
  { auth: true, schema: declineSchema, limit: { max: 30, windowMs: 60_000 } },
  async ({ userId, params }) => {
    const request = idSchema.safeParse(params.id).success
      ? bookingsRepo.decline(userId, params.id)
      : null;
    if (!request) throw new HttpError(404, "not_found", "This request is no longer available.");
    return { id: request.id, name: request.name, refunded: request.price };
  },
);
