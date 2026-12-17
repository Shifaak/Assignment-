import { JOIN_WINDOW_MINUTES } from "../constants";
import type { CallPhase, UpcomingCall } from "../types";

const MINUTE = 60_000;

export function getCallPhase(call: Pick<UpcomingCall, "startsAt">, now: number): CallPhase {
  const untilStart = Date.parse(call.startsAt) - now;
  if (untilStart <= 0) return "live";
  return untilStart <= JOIN_WINDOW_MINUTES * MINUTE ? "joinable" : "scheduled";
}

export const isCallOver = (call: Pick<UpcomingCall, "endsAt">, now: number) =>
  Date.parse(call.endsAt) <= now;

export function getNextCall(calls: UpcomingCall[], now: number) {
  return calls.find((call) => !isCallOver(call, now)) ?? null;
}
