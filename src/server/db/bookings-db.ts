import { randomUUID } from "node:crypto";
import type {
  BookingRequest,
  BookingsOverview,
  PastCall,
  UpcomingCall,
} from "@/features/bookings/types";
import type { AvailabilitySettings } from "@/features/availability/schemas/availability.schema";
import { persistedStore, withAutoSave } from "./persisted-store";
import type { PricingSettings } from "@/features/availability/schemas/pricing.schema";

interface DeclinedEntry {
  request: BookingRequest;
  declinedAt: number;
}

interface UserBookings {
  setupComplete: boolean;
  requests: BookingRequest[];
  upcoming: UpcomingCall[];
  past: PastCall[];
  declined: Map<string, DeclinedEntry>;
  availability: AvailabilitySettings;
  pricing: PricingSettings;
}

const IST_OFFSET_MS = 330 * 60_000;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

/** A moment `daysAhead` days from now at hh:mm India time, as ISO. */
function istAt(daysAhead: number, hour: number, minute = 0) {
  const ist = new Date(Date.now() + IST_OFFSET_MS);
  const utcMs = Date.UTC(
    ist.getUTCFullYear(),
    ist.getUTCMonth(),
    ist.getUTCDate() + daysAhead,
    hour,
    minute,
  );
  return new Date(utcMs - IST_OFFSET_MS).toISOString();
}

const plus = (iso: string, minutes: number) =>
  new Date(new Date(iso).getTime() + minutes * MINUTE).toISOString();
const isoDay = (daysAhead: number) => istAt(daysAhead, 12).slice(0, 10);

function seed(): UserBookings {
  const nextCallIn = Number(process.env.MOCK_NEXT_CALL_IN_MINUTES ?? 135);
  const kabirStart = new Date(Date.now() + nextCallIn * MINUTE).toISOString();
  const call = (c: Omit<UpcomingCall, "id" | "endsAt"> & { id?: string }): UpcomingCall => ({
    id: randomUUID(),
    endsAt: plus(c.startsAt, c.minutes),
    ...c,
  });

  const priyaStart = istAt(2, 16);
  const rohanStart = istAt(3, 11);
  const nikeStart = istAt(4, 15);

  const hours = (ranges: [string, string][]) => ({
    enabled: true,
    ranges: ranges.map(([start, end]) => ({ start, end })),
  });

  return {
    setupComplete: false,
    requests: [
      {
        id: randomUUID(),
        source: "fan",
        name: "Priya Sharma",
        handle: "@priya.wellness",
        history: "First-time booking",
        sinceLabel: "Fan since Aug 2026",
        type: "video",
        minutes: 30,
        price: 1500,
        startsAt: priyaStart,
        endsAt: plus(priyaStart, 30),
        respondBy: new Date(Date.now() + 22 * HOUR).toISOString(),
        message:
          "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
        competingRequests: 1,
      },
      {
        id: randomUUID(),
        source: "fan",
        name: "Rohan Mehta",
        handle: "@rohan.lifts",
        history: "Booked 2 calls before",
        sinceLabel: "Fan since Jan 2026",
        type: "voice",
        minutes: 15,
        price: 800,
        startsAt: rohanStart,
        endsAt: plus(rohanStart, 15),
        respondBy: new Date(Date.now() + 40 * HOUR).toISOString(),
        message: "Quick fitness Q&A, following up on your last reel.",
        competingRequests: 0,
      },
      {
        id: randomUUID(),
        source: "brand",
        name: "Nike India",
        handle: "@nike.in",
        history: "Collab call request",
        sinceLabel: "Brand since Mar 2026",
        type: "video",
        minutes: 30,
        price: 5000,
        startsAt: nikeStart,
        endsAt: plus(nikeStart, 30),
        respondBy: new Date(Date.now() + 30 * HOUR).toISOString(),
        message: "We'd love to talk about a spring collab.",
        competingRequests: 0,
      },
    ],
    upcoming: [
      call({
        source: "fan",
        name: "Kabir Singh",
        type: "video",
        minutes: 30,
        price: 1500,
        startsAt: kabirStart,
      }),
      call({
        source: "fan",
        name: "Ananya Rao",
        type: "voice",
        minutes: 15,
        price: 800,
        startsAt: istAt(3, 18),
      }),
      call({
        source: "fan",
        name: "Meera Iyer",
        type: "video",
        minutes: 30,
        price: 1500,
        startsAt: istAt(6, 12),
      }),
    ],
    past: [
      {
        id: randomUUID(),
        source: "fan",
        name: "Dev Malhotra",
        type: "video",
        minutes: 30,
        price: 1500,
        startsAt: istAt(-2, 17),
        endsAt: plus(istAt(-2, 17), 30),
        outcome: "completed",
      },
      {
        id: randomUUID(),
        source: "fan",
        name: "Sana Qureshi",
        type: "voice",
        minutes: 15,
        price: 800,
        startsAt: istAt(-4, 11),
        endsAt: plus(istAt(-4, 11), 15),
        outcome: "completed",
      },
      {
        id: randomUUID(),
        source: "brand",
        name: "Lenskart",
        type: "video",
        minutes: 30,
        price: 5000,
        startsAt: istAt(-6, 15),
        endsAt: plus(istAt(-6, 15), 30),
        outcome: "cancelled",
      },
      {
        id: randomUUID(),
        source: "fan",
        name: "Arjun Nair",
        type: "voice",
        minutes: 15,
        price: 800,
        startsAt: istAt(-9, 10),
        endsAt: plus(istAt(-9, 10), 15),
        outcome: "declined",
      },
    ],
    declined: new Map(),
    availability: {
      timezone: "Asia/Kolkata",
      weekly: {
        mon: hours([
          ["10:00", "13:00"],
          ["15:00", "18:00"],
        ]),
        tue: hours([
          ["10:00", "13:00"],
          ["14:00", "18:00"],
        ]),
        wed: hours([["10:00", "18:00"]]),
        thu: hours([
          ["11:00", "13:00"],
          ["14:00", "18:00"],
        ]),
        fri: hours([["10:00", "16:00"]]),
        sat: hours([["11:00", "14:00"]]),
        sun: { enabled: false, ranges: [] },
      },
      unavailableDays: [{ id: randomUUID(), from: isoDay(10), to: isoDay(13), note: "Travelling" }],
      rules: { breakMinutes: 15, noticeHours: 24, windowDays: 30 },
    },
    pricing: {
      video: { "15": 800, "30": 1500, "60": 2800 },
      voice: { "15": 600, "30": 1000, "60": null },
    },
  };
}

const { data: store, save } = persistedStore<Map<string, UserBookings>>(
  "bookings",
  () => new Map(),
);
const stateFor = (userId: string): UserBookings => {
  let state = store.get(userId);
  if (!state) {
    state = seed();
    store.set(userId, state);
  }
  return state;
};

const byStart = <T extends { startsAt: string }>(items: T[]) =>
  [...items].sort((a, b) => a.startsAt.localeCompare(b.startsAt));

export const bookingsRepo = withAutoSave(
  {
    overview(userId: string, username: string): BookingsOverview {
      const s = stateFor(userId);
      const fans = s.requests.filter((r) => r.source === "fan").length;
      const weekEnd = Date.now() + 7 * 24 * HOUR;
      const monthLabel = new Intl.DateTimeFormat("en-IN", {
        month: "short",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
      return {
        setupComplete: s.setupComplete,
        stats: [
          { label: "Total live streams", value: 1000, delta: 12 },
          { label: "Total video calls", value: 1000, delta: 12 },
          { label: "Total audio calls", value: 1000, delta: 12 },
          { label: "Total bookings", value: 1000, delta: 12 },
        ],
        summary: {
          needsResponse: { total: s.requests.length, fans, brands: s.requests.length - fans },
          upcomingThisWeek: s.upcoming.filter((c) => new Date(c.startsAt).getTime() < weekEnd)
            .length,
          earned: { monthLabel, amount: 24300, deltaPercent: 18, comparedTo: "September" },
        },
        requests: byStart(s.requests),
        upcoming: byStart(s.upcoming),
        aiSummary: { brands: ["Zomato", "Lenskart"] },
        bookingLink: `creator.link/${username}`,
      };
    },
    markSetupComplete: (userId: string) => void (stateFor(userId).setupComplete = true),
    accept(userId: string, id: string) {
      const s = stateFor(userId);
      const request = s.requests.find((r) => r.id === id);
      if (!request) return null;
      s.requests = s.requests.filter((r) => r.id !== id);
      const { id: callId, source, name, type, minutes, price, startsAt, endsAt } = request;
      s.upcoming.push({ id: callId, source, name, type, minutes, price, startsAt, endsAt });
      return request;
    },
    decline(userId: string, id: string) {
      const s = stateFor(userId);
      const request = s.requests.find((r) => r.id === id);
      if (!request) return null;
      s.requests = s.requests.filter((r) => r.id !== id);
      s.declined.set(id, { request, declinedAt: Date.now() });
      return request;
    },
    restore(userId: string, id: string) {
      const s = stateFor(userId);
      const entry = s.declined.get(id);
      if (!entry) return null;
      s.declined.delete(id);
      s.requests.push(entry.request);
      return entry.request;
    },
    cancelUpcoming(userId: string, id?: string) {
      const s = stateFor(userId);
      const cancelled = s.upcoming.filter((c) => !id || c.id === id);
      s.upcoming = s.upcoming.filter((c) => id && c.id !== id);
      s.past.unshift(...cancelled.map((c) => ({ ...c, outcome: "cancelled" as const })));
      return cancelled.length;
    },
    past: (userId: string) =>
      [...stateFor(userId).past].sort((a, b) => b.startsAt.localeCompare(a.startsAt)),
    upcomingCalls: (userId: string) => byStart(stateFor(userId).upcoming),
    availability: (userId: string) => stateFor(userId).availability,
    saveAvailability(userId: string, availability: AvailabilitySettings) {
      const s = stateFor(userId);
      s.availability = availability;
      s.setupComplete = true;
      return availability;
    },
    pricing: (userId: string) => stateFor(userId).pricing,
    savePricing: (userId: string, pricing: PricingSettings) => (stateFor(userId).pricing = pricing),
  },
  save,
);
