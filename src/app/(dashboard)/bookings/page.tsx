import type { Metadata } from "next";
import { BookingsPage } from "@/features/bookings/components/bookings-page";

export const metadata: Metadata = { title: "Bookings", robots: { index: false } };

export default function Page() {
  return <BookingsPage />;
}
