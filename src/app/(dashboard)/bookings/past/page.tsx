import type { Metadata } from "next";
import { PastCallsPage } from "@/features/bookings/components/past-calls-page";

export const metadata: Metadata = { title: "Past calls", robots: { index: false } };

export default function Page() {
  return <PastCallsPage />;
}
