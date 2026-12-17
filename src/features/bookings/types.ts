export type CallType = "video" | "voice";
export type RequestSource = "fan" | "brand";
export type CallPhase = "scheduled" | "joinable" | "live";

interface CallBase {
  id: string;
  source: RequestSource;
  name: string;
  type: CallType;
  minutes: number;
  price: number;
  startsAt: string;
  endsAt: string;
}

export interface BookingRequest extends CallBase {
  handle: string;
  history: string;
  sinceLabel: string;
  respondBy: string;
  message?: string;
  competingRequests: number;
}

export type UpcomingCall = CallBase;

export interface PastCall extends CallBase {
  outcome: "completed" | "declined" | "cancelled";
}

export interface BookingsOverview {
  setupComplete: boolean;
  stats: { label: string; value: number; delta: number }[];
  summary: {
    needsResponse: { total: number; fans: number; brands: number };
    upcomingThisWeek: number;
    earned: { monthLabel: string; amount: number; deltaPercent: number; comparedTo: string };
  };
  requests: BookingRequest[];
  upcoming: UpcomingCall[];
  aiSummary: { brands: string[] };
  bookingLink: string;
}
