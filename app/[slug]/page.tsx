import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, pages } from "@/content/pages";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { assetUrl } from "@/components/ui/Pic";

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  const hero = page.blocks.find((b) => b.type === "hero");
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.meta.title,
      description: page.meta.description,
      images: hero && hero.type === "hero" ? [assetUrl(hero.image.src)] : undefined,
      type: page.kind === "post" ? "article" : "website",
    },
  };
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return <BlockRenderer page={page} />;
}
