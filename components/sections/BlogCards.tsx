import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import { Title } from "@/components/ui/Title";
import { ButtonLink } from "@/components/ui/Button";
import { posts } from "@/content/pages";

/**
 * Post cards. Covers are 3:2 so the full image shows uncropped.
 * `featured` (blog index) makes the newest post a wide lead card, leaving an even 3-up grid below.
 */
export function PostGrid({ limit, exclude, featured = false }: { limit?: number; exclude?: string; featured?: boolean }) {
  const list = posts.filter((p) => p.slug !== exclude).slice(0, limit);
  return (
    <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p, i) => {
        const lead = featured && i === 0;
        return (
          <li key={p.slug} data-reveal className={lead ? "sm:col-span-2 lg:col-span-3" : ""}>
            <Link href={`/${p.slug}`} className={`group flex h-full flex-col ${lead ? "lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-10" : ""}`}>
              <div className="relative overflow-hidden rounded-[1.5rem] bg-sand">
                <Pic
                  src={p.post!.cover.src}
                  alt={p.post!.cover.alt}
                  className="aspect-[3/2]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes={lead ? "(min-width: 1024px) 55vw, (min-width: 640px) 90vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
                />
              </div>
              <div className={`flex flex-1 flex-col pt-4 ${lead ? "lg:pt-0" : ""}`}>
                <p className="text-sm text-muted">
                  {p.post!.category && <span className="font-medium text-terra">{p.post!.category}</span>}
                  {p.post!.category && p.post!.date && " · "}
                  {p.post!.date}
                </p>
                <h3 className={`mt-1 font-bold leading-snug transition-colors group-hover:text-terra ${lead ? "text-2xl lg:text-4xl" : "text-xl"}`}>{p.post!.title}</h3>
                <p className="mt-2 text-muted">{p.post!.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-terra">
                  Read article
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function BlogCards({ exclude, tone = "white" }: { exclude?: string; tone?: "white" | "cream" }) {
  return (
    <section className={`section-y ${tone === "cream" ? "bg-cream" : "bg-white"}`}>
      <div className="container-x">
        <Title aside={<ButtonLink href="/blog" variant="outline">All articles</ButtonLink>}>
          From the Ashram Journal
        </Title>
        <PostGrid limit={3} exclude={exclude} />
      </div>
    </section>
  );
}
