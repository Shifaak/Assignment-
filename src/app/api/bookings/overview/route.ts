import { route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";
import { userRepo } from "@/server/db/mock-db";

export const GET = route(
  { auth: true, limit: { max: 120, windowMs: 60_000 } },
  async ({ userId }) => bookingsRepo.overview(userId, userRepo.byId(userId)?.username ?? "creator"),
);
