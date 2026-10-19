import { CalendarDays } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import { ButtonLink } from "@/components/ui/Button";
import { EnquireButton } from "@/components/layout/Enquiry";
import type { HeroBlock, Page } from "@/content/types";

const isoDate = (d: string) => {
  const t = Date.parse(d);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
};

/**
 * Inner-page hero: cream panel, title + facts left, image collage right (echoes the home hero).
 * Above the fold, so nothing here waits on JS reveal animations.
 */
export function PageHero({ block, page, datesAnchor }: { block: HeroBlock; page: Page; datesAnchor?: string }) {
  const collage = (block.collage ?? []).slice(0, 4);
  const course = page.kind === "course" || page.kind === "short-course" ? block.title : undefined;

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_10%,#fffdf8_0%,#fffaea_55%)] pt-28 md:pt-32">
      <svg aria-hidden viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -top-32 size-[40rem] text-coral/10">
        <path
          fill="currentColor"
          d="M421 89c56 40 99 104 103 173s-31 142-86 192-130 76-201 63-139-64-167-131 0-150 46-214 115-110 179-120 70 0 126 37z"
        />
      </svg>
      <div className="container-x relative grid items-center gap-8 pb-12 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:pb-16">
        <div className="text-center">
          <h1 className="h-page text-ink">
            {block.title}
          </h1>
          {page.post && (page.post.date || page.post.category) && (
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
              {page.post.category && (
                <span className="rounded-full bg-white px-3 py-1 font-medium text-terra ring-1 ring-line">{page.post.category}</span>
              )}
              {page.post.date && <time dateTime={isoDate(page.post.date)}>{page.post.date}</time>}
            </p>
          )}
          {block.subtitle && (
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              {block.subtitle}
            </p>
          )}

          {block.facts && block.facts.length > 0 && (
            <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line">
              {block.facts.map((f) => (
                <div key={f.label} className="bg-white px-4 py-3.5">
                  <dt className="label-caps text-muted">{f.label}</dt>
                  <dd className="mt-1 font-bold leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {block.cta ? (
              <ButtonLink href={block.cta.href}>{block.cta.label}</ButtonLink>
            ) : (
              page.kind !== "post" && <EnquireButton course={course}>{course ? "Book your seat" : "Enquire now"}</EnquireButton>
            )}
            {datesAnchor && (
              <ButtonLink href={`#${datesAnchor}`} variant="outline" arrow={false}>
                <CalendarDays className="size-4" aria-hidden /> Dates &amp; fees
              </ButtonLink>
            )}
          </div>
        </div>

        <div className="relative">
          {collage.length >= 2 ? (
            <div className="grid h-[22rem] grid-cols-3 grid-rows-2 gap-2.5 sm:h-[26rem] md:h-[32rem] md:grid-cols-4 md:gap-3">
              <Pic
                src={block.image.src}
                alt={block.image.alt}
                priority
                className="col-span-2 row-span-2 rounded-[1.75rem] md:col-span-3"
                sizes="(min-width: 1024px) 38vw, 75vw"
              />
              {collage.slice(0, 2).map((c) => (
                <Pic key={c.src} src={c.src} alt={c.alt} className="rounded-[1.25rem]" sizes="(min-width: 1024px) 13vw, 25vw" />
              ))}
            </div>
          ) : (
            <Pic
              src={block.image.src}
              alt={block.image.alt}
              priority
              className={`rounded-[1.75rem] bg-sand ${page.kind === "post" ? "aspect-[3/2]" : "aspect-[5/4]"}`}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          )}
        </div>
      </div>
    </section>
  );
}
