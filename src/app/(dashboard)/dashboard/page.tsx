import type { Metadata } from "next";
import { HomePlaceholder } from "@/components/dashboard/home-placeholder";

export const metadata: Metadata = { title: "Home", robots: { index: false } };

export default function DashboardPage() {
  return <HomePlaceholder />;
}
