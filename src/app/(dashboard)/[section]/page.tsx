import type { Metadata } from "next";
import { Hammer } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { PLACEHOLDER_SECTIONS } from "@/config/navigation";

export const generateStaticParams = () =>
  PLACEHOLDER_SECTIONS.map(({ slug }) => ({ section: slug }));

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const { section } = await params;
  return {
    title: PLACEHOLDER_SECTIONS.find((s) => s.slug === section)?.title ?? "Not found",
    robots: { index: false },
  };
}

async function Section({ params }: Pick<PageProps<"/[section]">, "params">) {
  const { section } = await params;
  const page = PLACEHOLDER_SECTIONS.find((s) => s.slug === section);
  if (!page) notFound();

  return (
    <>
      <PageHeader title={page.title} />
      <EmptyState
        icon={Hammer}
        title="Coming soon"
        description={`${page.title} isn't part of this release yet.`}
      />
    </>
  );
}

export default function SectionPage({ params }: PageProps<"/[section]">) {
  return (
    <Suspense fallback={<Skeleton className="h-64 rounded-lg" />}>
      <Section params={params} />
    </Suspense>
  );
}
