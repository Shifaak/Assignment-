import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingsKeys } from "@/features/bookings/hooks/use-bookings";
import { errorMessage } from "@/lib/api-client";
import { notify } from "@/lib/notify";
import { availabilityApi } from "../api/availability.api";

export const availabilityKeys = {
  availability: ["bookings", "availability"] as const,
  pricing: ["bookings", "pricing"] as const,
};

export const useAvailability = () =>
  useQuery({
    queryKey: availabilityKeys.availability,
    queryFn: ({ signal }) => availabilityApi.get(signal),
    staleTime: Infinity,
  });

export const usePricing = () =>
  useQuery({
    queryKey: availabilityKeys.pricing,
    queryFn: ({ signal }) => availabilityApi.getPricing(signal),
    staleTime: Infinity,
  });

export function useSaveAvailability() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: availabilityApi.save,
    onSuccess: (response) => {
      client.setQueryData(availabilityKeys.availability, response);
      client.invalidateQueries({ queryKey: bookingsKeys.overview });
      notify.success("Availability saved · Your booked calls stay as they are");
    },
    onError: (error) =>
      notify.error(errorMessage(error) ?? "Couldn't save your availability. Please try again."),
  });
}

export function useSavePricing() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: availabilityApi.savePricing,
    onSuccess: (pricing) => {
      client.setQueryData(availabilityKeys.pricing, pricing);
      notify.success("Pricing saved · Your booked calls stay as they are");
    },
    onError: (error) =>
      notify.error(errorMessage(error) ?? "Couldn't save your pricing. Please try again."),
  });
}
