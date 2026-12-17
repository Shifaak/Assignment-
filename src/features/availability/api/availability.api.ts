import { api } from "@/lib/api-client";
import type { AvailabilityResponse, AvailabilitySettings } from "../schemas/availability.schema";
import type { PricingSettings } from "../schemas/pricing.schema";

export const availabilityApi = {
  get: (signal?: AbortSignal) =>
    api<AvailabilityResponse>("/bookings/availability", { method: "GET", signal }),
  save: (body: AvailabilitySettings) =>
    api<AvailabilityResponse>("/bookings/availability", { method: "PUT", body }),
  getPricing: (signal?: AbortSignal) =>
    api<PricingSettings>("/bookings/pricing", { method: "GET", signal }),
  savePricing: (body: PricingSettings) =>
    api<PricingSettings>("/bookings/pricing", { method: "PUT", body }),
};
