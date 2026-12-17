import type { Metadata } from "next";
import { Video } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { BOOKINGS_ROUTES } from "@/config/routes";

export const metadata: Metadata = { title: "Call lobby", robots: { index: false } };

export default function CallLobbyPage() {
  return (
    <>
      <PageHeader title="Call lobby" back={{ href: BOOKINGS_ROUTES.root, label: "Bookings" }} />
      <EmptyState
        icon={Video}
        title="The call lobby is coming soon"
        description="Camera and mic checks will live here. For now, head back to your bookings."
      />
    </>
  );
}
