import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles, Flower2, Globe2, Leaf } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import { Title } from "@/components/ui/Title";
import { benefits, courses } from "@/content/shared";

const benefitIcons = [Sparkles, Flower2, Globe2, Leaf];

export function CoursesSection({ showBenefits = true }: { showBenefits?: boolean }) {
  return (
    <section id="courses" className="section-y grain">
      <div className="container-x">
        <Title lead="Yoga Alliance (USA) certified programmes — from your first step to master teacher.">
          Yoga Teacher Training Courses in Bali
        </Title>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {courses.map((c) => (
            <li key={c.hours} data-reveal>
              {/* the h3 link stretches over the whole card (after:inset-0) so the accessible name stays short */}
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] focus-within:ring-2 focus-within:ring-terra ${
                  c.popular ? "ring-2 ring-terra" : "ring-1 ring-line"
                }`}
              >
                <div className="relative">
                  <Pic
                    src={c.image}
                    alt=""
                    className="aspect-[16/11]"
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                  {c.popular && (
                    <span className="label-caps absolute left-4 top-4 rounded-full bg-terra px-3 py-1.5 text-white">
                      Most popular
                    </span>
                  )}
                  <Image
                    src={c.badge}
                    alt=""
                    width={64}
                    height={64}
                    className="absolute right-4 top-4 size-14 object-contain drop-shadow-lg"
                  />
                  <p className="absolute bottom-3 left-5 text-white" aria-hidden>
                    <span className="text-6xl font-bold leading-none tracking-tight">{c.hours}</span>
                    <span className="ml-1.5 text-lg font-medium">hour</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold">
                    <Link href={c.href} className="outline-none after:absolute after:inset-0 after:rounded-[1.5rem] after:content-['']">
                      {c.title}
                    </Link>
                  </h3>
                  <dl className="mt-3 grid gap-2 text-[0.92rem]">
                    {[
                      ["Duration", c.duration],
                      ["Level", c.level],
                      ["Certificate", c.certification],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-3 border-b border-dashed border-line pb-2">
                        <dt className="text-muted">{k}</dt>
                        <dd className="text-right font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex items-end justify-between pt-5">
                    <p className="leading-none">
                      <span className="block text-sm text-muted">From</span>
                      <span className="text-2xl font-bold text-terra">{c.fee}</span>
                    </p>
                    <span
                      aria-hidden
                      className="grid size-11 place-items-center rounded-full bg-cream text-terra transition-colors duration-300 group-hover:bg-terra group-hover:text-white"
                    >
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {showBenefits && (
          <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-line ring-1 ring-line lg:grid-cols-4">
            {benefits.map((b, i) => {
              const Icon = benefitIcons[i];
              return (
                <li key={b.title} className="flex flex-col items-start gap-3 bg-white p-4 sm:flex-row sm:gap-3.5 sm:p-5" data-reveal>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-blush text-terra">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-bold">{b.title}</span>
                    <span className="block text-sm text-muted">{b.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
