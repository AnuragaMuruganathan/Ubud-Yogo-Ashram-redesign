import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...pages.map((p) => ({
      url: `${site.url}/${p.slug}`,
      changeFrequency: p.kind === "post" ? ("monthly" as const) : ("weekly" as const),
      priority: p.kind === "course" ? 0.9 : p.kind === "post" ? 0.6 : 0.7,
      lastModified: p.post?.date ? new Date(p.post.date) : undefined,
    })),
  ];
}
