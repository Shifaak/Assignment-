import { api } from "@/lib/api-client";
import type { DeclineInput } from "../schemas/bookings.schema";
import type { BookingsOverview, PastCall } from "../types";

export const bookingsApi = {
  overview: (signal?: AbortSignal) =>
    api<BookingsOverview>("/bookings/overview", { method: "GET", signal }),
  past: (signal?: AbortSignal) => api<PastCall[]>("/bookings/past", { method: "GET", signal }),
  acceptRequest: (id: string) =>
    api<{ id: string; name: string }>(`/bookings/requests/${id}/accept`),
  declineRequest: ({ id, ...body }: DeclineInput & { id: string }) =>
    api<{ id: string; name: string; refunded: number }>(`/bookings/requests/${id}/decline`, {
      body,
    }),
  restoreRequest: (id: string) => api<{ id: string }>(`/bookings/requests/${id}/restore`),
  cancelCall: (id: string) => api<{ cancelled: number }>(`/bookings/upcoming/${id}/cancel`),
  cancelAllCalls: () => api<{ cancelled: number }>("/bookings/upcoming/cancel-all"),
};
