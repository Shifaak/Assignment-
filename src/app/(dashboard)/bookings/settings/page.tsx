import type { Metadata } from "next";
import { AvailabilityPricingPage } from "@/features/availability/components/availability-pricing-page";

export const metadata: Metadata = { title: "Availability & pricing", robots: { index: false } };

export default function Page() {
  return <AvailabilityPricingPage />;
}
