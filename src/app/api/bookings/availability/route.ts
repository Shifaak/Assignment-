import {
  availabilitySchema,
  type AvailabilityResponse,
} from "@/features/availability/schemas/availability.schema";
import { route } from "@/server/api/route";
import { bookingsRepo } from "@/server/db/bookings-db";
import { userRepo } from "@/server/db/mock-db";

const respond = (userId: string): AvailabilityResponse => {
  const username = userRepo.byId(userId)?.username ?? "creator";
  return {
    availability: bookingsRepo.availability(userId),
    barter: { eligible: true, followerLimit: 10_000 },
    bookingPage: { label: `creator.link/${username}`, url: `https://creator.link/${username}` },
  };
};

export const GET = route({ auth: true, limit: { max: 60, windowMs: 60_000 } }, async ({ userId }) =>
  respond(userId),
);

export const PUT = route(
  {
    auth: true,
    schema: availabilitySchema,
    limit: { max: 20, windowMs: 60_000 },
    maxBytes: 32_768,
  },
  async ({ body, userId }) => {
    bookingsRepo.saveAvailability(userId, body);
    return respond(userId);
  },
);
