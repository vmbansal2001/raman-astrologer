import { notFound } from "next/navigation";
import {
  getEntryByPath,
  getPublishedRoutes,
  getCollection,
} from "@/lib/content";
import type { BabyName, RamShalakhaReading } from "@/lib/types";
import { metadataFor } from "@/lib/seo";
import { DetailPage } from "@/components/detail-page";
import { BabyNameFinder } from "@/components/baby-name-finder";
import { RamShalakha } from "@/components/ram-shalakha";

export async function generateStaticParams() {
  return (await getPublishedRoutes("service")).map((entry) => ({
    slug: entry.slug,
  }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const entry = await getEntryByPath(`/services/${(await params).slug}/`);
  return entry?.type === "service"
    ? metadataFor(entry.title, entry.excerpt, entry.path)
    : {};
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const entry = await getEntryByPath(`/services/${(await params).slug}/`);
  if (!entry || entry.type !== "service") notFound();
  let tool: React.ReactNode;
  if (entry.slug === "baby-names")
    tool = <BabyNameFinder names={await getCollection<BabyName>("babyName")} />;
  if (entry.slug === "ram-shalakha") {
    const [content] = await getCollection<{ readings: RamShalakhaReading[] }>(
      "ramShalakha",
    );
    tool = <RamShalakha readings={content?.readings || []} />;
  }
  return <DetailPage entry={entry}>{tool}</DetailPage>;
}
