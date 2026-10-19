import { Check } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import { ButtonLink } from "@/components/ui/Button";
import { about } from "@/content/shared";

export function AboutSection() {
  return (
    <section className="section-y bg-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative" data-reveal="scale">
          <Pic
            src={about.image.src}
            alt={about.image.alt}
            className="aspect-[4/5] max-h-[40rem] w-full rounded-[2rem] lg:aspect-[5/6]"
            sizes="(min-width: 1024px) 45vw, 100vw"
            parallax={6}
          />
          <div className="absolute -bottom-5 left-5 right-5 grid grid-cols-3 divide-x divide-line rounded-2xl bg-white/95 py-4 shadow-[var(--shadow-soft)] backdrop-blur md:left-auto md:right-6 md:w-[26rem]">
            {about.stats.map((s) => (
              <div key={s.label} className="px-3 text-center">
                <p className="text-2xl font-bold text-terra md:text-3xl">{s.value}</p>
                <p className="mt-0.5 text-[0.8rem] leading-tight text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 lg:pt-0">
          <h2 className="h-section" data-reveal>
            {about.title}
          </h2>
          <div className="mt-5 grid gap-3 text-lg text-muted" data-reveal>
            {about.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2" data-reveal>
            {about.points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 rounded-xl bg-cream px-3.5 py-3 text-[0.95rem] font-medium">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-terra text-white">
                  <Check className="size-3.5" aria-hidden strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3" data-reveal>
            <ButtonLink href="/about-yoga-school-in-bali">About the ashram</ButtonLink>
            <ButtonLink href="/food-and-accommodation-in-bali" variant="outline" arrow={false}>
              Food &amp; stay
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
