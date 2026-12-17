import Link from "next/link";
import { ROUTES } from "@/config/routes";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-heading font-semibold">Page not found</h1>
      <p className="text-content-secondary">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href={ROUTES.home} className="font-semibold underline underline-offset-4">
        Go home
      </Link>
    </main>
  );
}
