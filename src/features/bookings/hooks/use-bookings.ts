import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/lib/notify";
import { errorMessage } from "@/lib/api-client";
import { bookingsApi } from "../api/bookings.api";
import { formatRupees } from "../lib/format";
import { firstName } from "../lib/format";
import type { BookingsOverview } from "../types";

export const bookingsKeys = {
  overview: ["bookings", "overview"] as const,
  past: ["bookings", "past"] as const,
};

export const useBookingsOverview = () =>
  useQuery({
    queryKey: bookingsKeys.overview,
    queryFn: ({ signal }) => bookingsApi.overview(signal),
    refetchInterval: 60_000,
    staleTime: 30_000,
  });

export const usePastCalls = () =>
  useQuery({ queryKey: bookingsKeys.past, queryFn: ({ signal }) => bookingsApi.past(signal) });

function useOverviewMutation<TVars, TData>(
  mutationFn: (vars: TVars) => Promise<TData>,
  optimistic: (data: BookingsOverview, vars: TVars) => BookingsOverview,
  onSuccess?: (data: TData, vars: TVars) => void,
) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onMutate: async (vars: TVars) => {
      await client.cancelQueries({ queryKey: bookingsKeys.overview });
      const previous = client.getQueryData<BookingsOverview>(bookingsKeys.overview);
      if (previous) client.setQueryData(bookingsKeys.overview, optimistic(previous, vars));
      return { previous };
    },
    onError: (error, _vars, context) => {
      if (context?.previous) client.setQueryData(bookingsKeys.overview, context.previous);
      notify.error(errorMessage(error) ?? "Something went wrong. Please try again.");
    },
    onSuccess,
    onSettled: () => client.invalidateQueries({ queryKey: bookingsKeys.overview }),
  });
}

export const useAcceptRequest = () =>
  useOverviewMutation(
    bookingsApi.acceptRequest,
    (data, id) => ({ ...data, requests: data.requests.filter((r) => r.id !== id) }),
    ({ name }) => notify.success(`Request accepted · ${firstName(name)} was added to Upcoming`),
  );

export function useRestoreRequest() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: bookingsApi.restoreRequest,
    onSuccess: () => {
      notify.success("Request restored");
      return client.invalidateQueries({ queryKey: bookingsKeys.overview });
    },
    onError: (error) => notify.error(errorMessage(error) ?? "Couldn't restore this request."),
  });
}

export function useDeclineRequest() {
  const restore = useRestoreRequest();
  return useOverviewMutation(
    bookingsApi.declineRequest,
    (data, { id }) => ({ ...data, requests: data.requests.filter((r) => r.id !== id) }),
    ({ id, name, refunded }) =>
      notify.success(
        `Request declined · ${firstName(name)} is refunded ${formatRupees(refunded)}`,
        {
          duration: 8000,
          action: { label: "Undo", onClick: () => restore.mutate(id) },
        },
      ),
  );
}

export const useCancelCall = () =>
  useOverviewMutation(
    bookingsApi.cancelCall,
    (data, id) => ({ ...data, upcoming: data.upcoming.filter((c) => c.id !== id) }),
    () => notify.success("Call cancelled · The booker is refunded"),
  );

export const useCancelAllCalls = () =>
  useOverviewMutation(
    bookingsApi.cancelAllCalls,
    (data) => ({ ...data, upcoming: [] }),
    ({ cancelled }) =>
      notify.success(
        `${cancelled} ${cancelled === 1 ? "call" : "calls"} cancelled · Everyone is refunded`,
      ),
  );
