import Image from "next/image";
import { Check, X, Package, Clock, CreditCard, Info, GraduationCap, Sparkles } from "lucide-react";
import { Pic, assetUrl } from "@/components/ui/Pic";
import { CertFan } from "@/components/ui/CertFan";
import { Title } from "@/components/ui/Title";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { YouTube } from "@/components/ui/YouTube";
import { EnquireButton } from "@/components/layout/Enquiry";
import { Section, slugify, type Tone } from "./Section";
import type {
  AccordionBlock,
  AccountsBlock,
  ArticleBlock,
  CardsBlock,
  CertificationBlock,
  DatesBlock,
  FactsBlock,
  GalleryBlock,
  IntroBlock,
  ListsBlock,
  QuoteBlock,
  ScheduleBlock,
  TeachersBlock,
  TimelineBlock,
  VideoBlock,
} from "@/content/types";
import { site } from "@/content/site";

type P<B> = { block: B; tone: Tone; course?: string };

/* ---------------- Intro ---------------- */
function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`mt-6 grid gap-2.5 ${className}`} data-reveal>
      {items.map((b) => (
        <li key={b} className="flex gap-3 rounded-xl bg-cream/70 px-4 py-3 ring-1 ring-line/60">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-coral text-white">
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          <span className="text-[0.97rem]">{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <div className="grid max-w-2xl gap-3 text-lg text-muted" data-reveal>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </div>
  );
}

export function IntroView({ block, tone }: P<IntroBlock>) {
  const imgs = block.images ?? [];
  const title = (
    <h2 className="h-section" data-reveal>
      {block.title}
    </h2>
  );

  // Text-only intro: editorial split (title left, copy right) so no half-row sits empty.
  if (!imgs.length) {
    return (
      <Section tone={tone}>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {title}
          <div>
            <Lines lines={block.lines} />
            {block.bullets && <CheckList items={block.bullets} className="sm:grid-cols-2" />}
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section tone={tone}>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className={block.imageSide === "left" ? "lg:order-2" : ""}>
          {title}
          <div className="mt-5">
            <Lines lines={block.lines} />
          </div>
          {block.bullets && <CheckList items={block.bullets} />}
        </div>
        {imgs.length === 1 ? (
          <Pic src={imgs[0].src} alt={imgs[0].alt} className="aspect-[5/4] rounded-[1.75rem]" sizes="(min-width: 1024px) 45vw, 100vw" parallax={5} />
        ) : (
          <div className="grid h-[24rem] grid-cols-2 gap-3 md:h-[30rem]" data-reveal="scale">
            <Pic src={imgs[0].src} alt={imgs[0].alt} className="row-span-2 rounded-[1.5rem]" sizes="(min-width: 1024px) 23vw, 50vw" />
            {imgs.slice(1, 3).map((im) => (
              <Pic key={im.src} src={im.src} alt={im.alt} className={`rounded-[1.5rem] ${imgs.length === 2 ? "row-span-2" : ""}`} sizes="(min-width: 1024px) 23vw, 50vw" />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

/* ---------------- Facts ---------------- */
export function FactsView({ block, tone }: P<FactsBlock>) {
  return (
    <Section tone={tone} className="!py-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line md:grid-cols-4">
        {block.items.map((f) => (
          <div key={f.label} className="bg-white p-5">
            <dt className="label-caps text-muted">{f.label}</dt>
            <dd className="mt-1 text-lg font-bold">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* ---------------- Cards ---------------- */
/**
 * Grid that never leaves a half-empty last row: trailing cards stretch to fill it.
 * (Literal class names so Tailwind can see them.)
 */
function fillGrid(n: number, cols: 2 | 3 | 4) {
  const base = { 2: "lg:col-span-1", 3: "lg:col-span-2", 4: "lg:col-span-3" }[cols];
  const tail: Record<number, string> =
    cols === 3 ? { 1: "lg:col-span-6", 2: "lg:col-span-3" } : cols === 4 ? { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4" } : { 1: "lg:col-span-2" };
  const r = n % cols;
  return {
    grid: `sm:grid-cols-2 ${{ 2: "lg:grid-cols-2", 3: "lg:grid-cols-6", 4: "lg:grid-cols-12" }[cols]}`,
    /** true for trailing cards stretched wider than a normal column */
    wide: (i: number) => r > 0 && i >= n - r,
    item: (i: number) =>
      [i >= n - r ? tail[r] : base, n % 2 === 1 && i === n - 1 ? "sm:col-span-2" : ""].join(" "),
  };
}

export function CardsView({ block, tone }: P<CardsBlock>) {
  const variant = block.variant ?? (block.items.some((i) => i.image) ? "image" : "tile");
  const n = block.items.length;
  const cols = block.columns ?? (n % 4 === 0 ? 4 : n === 2 ? 2 : 3);
  const { grid, item, wide } = fillGrid(n, cols);
  const imgSizes = `(min-width: 1024px) ${{ 2: "45vw", 3: "30vw", 4: "22vw" }[cols]}, (min-width: 640px) 45vw, 100vw`;
  const inner = tone === "cream" ? "bg-white" : "bg-cream";

  return (
    <Section tone={tone} id={slugify(block.title)}>
      <Title lead={block.lead}>{block.title}</Title>

      {variant === "steps" ? (
        <ol className={`grid gap-3 ${grid}`}>
          {block.items.map((it, i) => (
            <li key={it.title} className={`relative rounded-2xl p-5 ${inner} ${item(i)}`} data-reveal>
              <span className="text-4xl font-bold text-terra/40" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-bold">{it.title}</h3>
              {it.text && <p className="mt-1.5 text-[0.95rem] text-muted">{it.text}</p>}
            </li>
          ))}
        </ol>
      ) : variant === "image" ? (
        <ul className={`grid gap-4 ${grid}`}>
          {block.items.map((it, i) => (
            <li key={it.title} className={`group ${item(i)}`} data-reveal>
              <article className={`h-full overflow-hidden rounded-[1.5rem] ${inner}`}>
                {it.image && (
                  <Pic
                    src={it.image.src}
                    alt={it.image.alt}
                    className={`aspect-[4/3] ${wide(i) ? "lg:aspect-[21/9]" : ""}`}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes={wide(i) ? "(min-width: 1024px) 90vw, (min-width: 640px) 45vw, 100vw" : imgSizes}
                  />
                )}
                <div className="p-5">
                  {it.meta && <p className="text-sm font-medium text-terra">{it.meta}</p>}
                  <h3 className="text-lg font-bold">{it.title}</h3>
                  {it.text && <p className="mt-1.5 text-[0.95rem] text-muted">{it.text}</p>}
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <ul className={`grid gap-3 ${grid}`}>
          {block.items.map((it, i) => (
            <li
              key={it.title}
              className={`rounded-2xl p-5 ring-1 ring-line/70 ${inner} ${item(i)}`}
              data-reveal
            >
              <span className="grid size-10 place-items-center rounded-full bg-blush text-terra" aria-hidden>
                <Sparkles className="size-[1.1rem]" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{it.title}</h3>
              {it.meta && <p className="text-sm font-medium text-terra">{it.meta}</p>}
              {it.text && <p className="mt-1.5 text-[0.95rem] text-muted">{it.text}</p>}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

/* ---------------- Timeline ---------------- */
export function TimelineView({ block, tone }: P<TimelineBlock>) {
  const n = block.items.length;
  return (
    <Section tone={tone}>
      <Title>{block.title}</Title>
      <ol className={`relative grid gap-6 md:gap-4 ${n >= 4 ? "md:grid-cols-4" : n === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        <span aria-hidden className="absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-px bg-coral/40 md:left-0 md:top-[1.35rem] md:h-px md:w-full" />
        {block.items.map((it, i) => (
          <li key={it.title + i} className="relative flex gap-4 md:flex-col md:gap-0" data-reveal>
            <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-terra text-sm font-bold text-white ring-4 ring-[var(--ring-bg)]" style={{ ["--ring-bg" as string]: tone === "cream" ? "#fffaea" : "#fff" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="md:mt-4 md:pr-4">
              {it.date && <p className="text-sm font-medium text-terra">{it.date}</p>}
              <h3 className="mt-0.5 text-lg font-bold">{it.title}</h3>
              {it.text && <p className="mt-1 text-[0.95rem] text-muted">{it.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------------- Schedule ---------------- */
export function ScheduleView({ block, tone }: P<ScheduleBlock>) {
  const half = Math.ceil(block.rows.length / 2);
  const cols = [block.rows.slice(0, half), block.rows.slice(half)];
  return (
    <Section tone={tone} id={slugify(block.title)}>
      <Title>{block.title}</Title>
      <div className="grid gap-3 md:grid-cols-2 md:gap-4">
        {cols.map((rows, c) => (
          <ul key={c} className={`overflow-hidden rounded-[1.5rem] ring-1 ring-line ${tone === "cream" ? "bg-white" : "bg-cream"}`} data-reveal>
            {rows.map((r) => (
              <li key={r.time + r.activity} className="flex items-center gap-4 border-b border-line/70 px-5 py-3.5 last:border-0">
                <Clock className="size-4 shrink-0 text-coral" aria-hidden />
                <span className="w-28 shrink-0 text-sm font-bold tabular-nums text-terra">{r.time}</span>
                <span className="text-[0.97rem]">{r.activity}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Dates & fees ---------------- */
export function DatesView({ block, tone, course }: P<DatesBlock>) {
  return (
    <Section tone={tone} id={slugify(block.title)}>
      <Title lead={block.duration ? `Course duration: ${block.duration}` : undefined}>{block.title}</Title>
      <div className={`grid gap-5 ${block.fees.length ? "lg:grid-cols-[1.25fr_0.75fr]" : ""}`}>
        <ul className="grid content-start gap-2.5 sm:grid-cols-2">
          {block.dates.map((d) => {
            const full = d.status && /full|closed|sold/i.test(d.status);
            return (
              <li
                key={d.range}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 ring-1 ring-line ${tone === "cream" ? "bg-white" : "bg-cream"}`}
                data-reveal
              >
                <span className="font-medium tabular-nums">{d.range}</span>
                <span className={`flex items-center gap-1.5 text-sm font-medium ${full ? "text-muted" : "text-[#1f6f3f]"}`}>
                  <span className={`size-2 rounded-full ${full ? "bg-muted" : "bg-[#1f6f3f]"}`} aria-hidden />
                  {d.status ?? "Available"}
                </span>
              </li>
            );
          })}
        </ul>

        {block.fees.length > 0 && (
          <aside className="self-start rounded-[1.5rem] bg-terra-deep p-6 text-white lg:sticky lg:top-(--sticky-top)" data-reveal="scale">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <CreditCard className="size-5 text-coral-soft" aria-hidden /> Course fees
            </h3>
            <ul className="mt-4 divide-y divide-white/15">
              {block.fees.map((f) => (
                <li key={f.label} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-white/90">{f.label}</span>
                  <span className="shrink-0 text-lg font-bold">{f.price}</span>
                </li>
              ))}
            </ul>
            {block.note && <p className="mt-3 text-sm text-white/85">{block.note}</p>}
            <div className="mt-5 grid gap-2.5">
              <EnquireButton course={course} variant="light" className="w-full">
                Book your seat
              </EnquireButton>
              <ButtonLink href="/course-payment" variant="ghost" arrow={false} className="w-full">
                Payment options
              </ButtonLink>
            </div>
          </aside>
        )}
      </div>
    </Section>
  );
}

/* ---------------- Lists ---------------- */
const toneIcon = {
  positive: { Icon: Check, cls: "bg-[#e3f3e8] text-[#1f6f3f]" },
  negative: { Icon: X, cls: "bg-blush text-terra" },
  neutral: { Icon: Package, cls: "bg-sand text-ink" },
};

export function ListsView({ block, tone }: P<ListsBlock>) {
  const n = block.lists.length;
  return (
    <Section tone={tone}>
      {block.title && <Title>{block.title}</Title>}
      <div className={`grid gap-4 ${n >= 3 ? "lg:grid-cols-3" : n === 2 ? "md:grid-cols-2" : ""}`}>
        {block.lists.map((l) => {
          const { Icon, cls } = toneIcon[l.tone ?? "neutral"];
          return (
            <div key={l.title} className={`rounded-[1.5rem] p-6 ring-1 ring-line ${tone === "cream" ? "bg-white" : "bg-cream"}`} data-reveal>
              {!(n === 1 && block.title) && <h3 className="mb-4 text-xl font-bold">{l.title}</h3>}
              <ul className={`grid gap-x-8 gap-y-2.5 ${n === 1 ? "md:grid-cols-2" : ""}`}>
                {l.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[0.97rem]">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${cls}`}>
                      <Icon className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- Gallery ---------------- */
export function GalleryView({ block, tone }: P<GalleryBlock>) {
  const imgs = block.images.slice(0, 10);
  return (
    <Section tone={tone}>
      {block.title && <Title>{block.title}</Title>}
      <ul className="grid grid-flow-dense auto-rows-[9.5rem] grid-cols-2 gap-3 md:auto-rows-[12rem] md:grid-cols-4">
        {imgs.map((im, i) => (
          <li
            key={im.src}
            className={`overflow-hidden rounded-[1.25rem] ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 5 && imgs.length % 2 === 0 ? "md:col-span-2" : ""}`}
            data-reveal="scale"
          >
            <Pic
              src={im.src}
              alt={im.alt}
              className="size-full"
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------- Certification ---------------- */
export function CertificationView({ block, tone }: P<CertificationBlock>) {
  return (
    <Section tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="grid size-12 place-items-center rounded-full bg-blush text-terra" aria-hidden>
            <GraduationCap className="size-6" />
          </span>
          <h2 className="h-section mt-5" data-reveal>
            {block.title}
          </h2>
          <div className="mt-4 grid gap-3 text-lg text-muted" data-reveal>
            {block.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          {block.bullets && (
            <ul className="mt-5 grid gap-2.5" data-reveal>
              {block.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-coral text-white">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
        <CertFan images={block.images} />
      </div>
    </Section>
  );
}

/* ---------------- Accordion (FAQ, travel guide, terms) ---------------- */
export function AccordionView({ block, tone, cta = true }: P<AccordionBlock> & { cta?: boolean }) {
  return (
    <Section tone={tone} id={slugify(block.title)}>
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
        <div className="lg:sticky lg:top-(--sticky-top) lg:self-start">
          <h2 className="h-section" data-reveal>
            {block.title}
          </h2>
          {block.lead && (
            <p className="mt-3 text-lg text-muted" data-reveal>
              {block.lead}
            </p>
          )}
          {cta && (
            <div className="mt-6 hidden lg:block" data-reveal>
              <ButtonLink href={site.whatsapp} variant="outline" arrow={false}>
                Still curious? Ask us
              </ButtonLink>
            </div>
          )}
        </div>
        <div data-reveal>
          <Accordion
            numbered
            items={block.items.map((it) => ({
              q: it.q,
              a: (
                <>
                  <p>{it.a}</p>
                  {it.list && (
                    <ul className="mt-2 grid gap-1.5">
                      {it.list.map((l) => (
                        <li key={l} className="flex gap-2">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ),
            }))}
          />
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Teachers (profiles) ---------------- */
export function TeachersView({ block, tone }: P<TeachersBlock>) {
  const featured = block.items.filter((t) => t.bio || t.education?.length || t.expertise?.length);
  const rest = block.items.filter((t) => !featured.includes(t));
  const inner = tone === "cream" ? "bg-white" : "bg-cream";
  return (
    <Section tone={tone}>
      <Title>{block.title}</Title>
      <div className="grid gap-5">
        {featured.map((t, i) => (
          <article key={t.name} className={`grid overflow-hidden rounded-[1.75rem] md:grid-cols-[0.8fr_1.2fr] ${inner}`} data-reveal>
            <Pic
              src={t.image.src}
              alt={t.image.alt}
              className={`aspect-[4/5] md:aspect-auto md:min-h-[26rem] ${i % 2 ? "md:order-2" : ""}`}
              imgClassName="object-top"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <div className="p-6 md:p-9">
              <h3 className="text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight">{t.name}</h3>
              <p className="mt-1 text-terra">
                {[t.role, t.years && `${t.years} years teaching`].filter(Boolean).join(" · ")}
              </p>
              {t.bio && <p className="mt-4 text-lg text-muted">{t.bio}</p>}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {[
                  { title: "Education", items: t.education },
                  { title: "Expertise", items: t.expertise },
                ]
                  .filter((g) => g.items?.length)
                  .map((g) => (
                    <div key={g.title}>
                      <h4 className="label-caps text-muted">{g.title}</h4>
                      <ul className="mt-3 grid gap-2">
                        {g.items!.map((it) => (
                          <li key={it} className="flex gap-2.5 text-[0.95rem]">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>
          </article>
        ))}

        {rest.length > 0 && (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {rest.map((t) => (
              <li key={t.name} className="group" data-reveal>
                <Pic
                  src={t.image.src}
                  alt={t.image.alt}
                  className="aspect-[3/4] rounded-[1.25rem] bg-sand"
                  imgClassName="object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 18vw, 45vw"
                />
                <h3 className="mt-3 font-bold">{t.name}</h3>
                <p className="text-sm text-muted">
                  {[t.role, t.years && `${t.years} years`].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}

/* ---------------- Quote ---------------- */
export function QuoteView({ block }: P<QuoteBlock>) {
  return (
    <section className="section-y relative overflow-hidden bg-terra-deep text-center text-white">
      <svg aria-hidden viewBox="0 0 600 600" className="absolute -left-32 -top-40 size-[30rem] text-white/[0.05] motion-safe:animate-[spin_80s_linear_infinite]">
        <path fill="currentColor" d="M421 89c56 40 99 104 103 173s-31 142-86 192-130 76-201 63-139-64-167-131 0-150 46-214 115-110 179-120 70 0 126 37z" />
      </svg>
      <figure className="container-x relative max-w-4xl" data-reveal>
        <blockquote className="text-[clamp(1.4rem,3vw,2.2rem)] font-medium leading-snug">{block.text}</blockquote>
        {block.translation && <figcaption className="mx-auto mt-4 max-w-2xl text-lg text-white/75">{block.translation}</figcaption>}
        {block.by && <p className="mt-3 text-sm text-coral-soft">{block.by}</p>}
      </figure>
    </section>
  );
}

/* ---------------- Accounts (payment) ---------------- */
export function AccountsView({ block, tone }: P<AccountsBlock>) {
  const inner = tone === "cream" ? "bg-white" : "bg-cream";
  return (
    <Section tone={tone}>
      <Title>{block.title}</Title>
      {block.methods && (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.methods.map((m) => (
            <li key={m.title} className={`flex gap-4 rounded-2xl p-5 ring-1 ring-line ${inner} ${m.image ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`} data-reveal>
              <div className="flex-1">
                <h3 className="text-lg font-bold">{m.title}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{m.text}</p>
                {m.image && (
                  <Image src={assetUrl(m.image.src)} alt={m.image.alt} width={220} height={220} className="mt-4 size-48 rounded-xl bg-white object-contain p-2 ring-1 ring-line" />
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {block.accounts.map((a) => (
          <div key={a.title} className="overflow-hidden rounded-[1.5rem] ring-1 ring-line" data-reveal>
            <h3 className="bg-terra px-6 py-4 text-lg font-bold text-white">{a.title}</h3>
            <dl className={`divide-y divide-line ${inner}`}>
              {a.rows.map((r) => (
                <div key={r.label} className="grid gap-0.5 px-5 py-3 text-[0.95rem] sm:grid-cols-[9.5rem_1fr] sm:gap-3 sm:px-6">
                  <dt className="text-muted">{r.label}</dt>
                  <dd className="select-all break-words font-medium">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      {block.notes && (
        <div className="mt-5 rounded-[1.5rem] bg-blush/70 p-6" data-reveal>
          <h3 className="flex items-center gap-2 font-bold text-terra">
            <Info className="size-5" aria-hidden /> Important payment notes
          </h3>
          <ul className="mt-3 grid gap-2 md:grid-cols-2">
            {block.notes.map((n) => (
              <li key={n} className="flex gap-2.5 text-[0.95rem]">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-terra" aria-hidden />
                {n}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

/* ---------------- Article (blog post body) ---------------- */
export function ArticleView({ block, tone }: P<ArticleBlock>) {
  return (
    <Section tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
        <article className="max-w-3xl">
          {block.sections.map((s, i) => (
            <section key={i} className="mb-8 last:mb-0">
              {s.heading && <h2 className="mb-3 mt-2 text-[clamp(1.4rem,2.4vw,1.85rem)] font-bold leading-tight">{s.heading}</h2>}
              {s.paras?.map((p) => (
                <p key={p} className="mb-3 text-[1.07rem] leading-[1.75] text-ink/85">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mb-3 grid gap-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[1.03rem] leading-relaxed text-ink/85">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <aside className="lg:sticky lg:top-(--sticky-top) lg:self-start">
          <div className="rounded-[1.5rem] bg-terra-deep p-6 text-white">
            <h2 className="text-2xl font-bold leading-tight">Train with us in Ubud</h2>
            <p className="mt-2 text-white/85">Yoga Alliance certified 100–500 hour teacher trainings.</p>
            <div className="mt-5 grid gap-2.5">
              <ButtonLink href="/200-hour-yoga-teacher-training-in-bali" variant="light">
                200 Hour TTC
              </ButtonLink>
              <EnquireButton variant="ghost" arrow={false} className="w-full" />
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}

/* ---------------- Video ---------------- */
export function VideoView({ block, tone }: P<VideoBlock>) {
  return (
    <Section tone={tone}>
      <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="h-section" data-reveal>
            {block.title}
          </h2>
          {block.lines?.map((l) => (
            <p key={l} className="mt-3 text-lg text-muted" data-reveal>
              {l}
            </p>
          ))}
        </div>
        <YouTube id={block.youtubeId} title={block.title} />
      </div>
    </Section>
  );
}
