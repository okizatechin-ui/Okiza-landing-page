import { notFound } from "next/navigation";
import { USE_CASE_SLUGS } from "@/lib/useCases";
import UseCaseView from "./UseCaseView";

// Only the known verticals are valid; any other slug returns a 404 instead of
// silently rendering a duplicate of the Startups page.
export const dynamicParams = false;

export function generateStaticParams() {
  return USE_CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { alternates: { canonical: `/marketing-automation/${slug}` } };
}

export default async function UseCasePage({ params }) {
  const { slug } = await params;
  if (!USE_CASE_SLUGS.includes(slug)) notFound();
  return <UseCaseView slug={slug} />;
}
