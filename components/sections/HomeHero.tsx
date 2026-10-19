"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { EnquireButton } from "@/components/layout/Enquiry";
import { Pic } from "@/components/ui/Pic";
import { rating } from "@/content/shared";

gsap.registerPlugin(useGSAP);

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Home hero: headline left, a photo of the practice right in an organic coral frame.
 * Entrance is CSS (globals.css .hh-*) so it plays on first paint; GSAP only adds the gentle float + parallax.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hh-float-a", { y: -12, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".hh-float-b", { y: 10, duration: 4.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".hh-visual", {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[radial-gradient(circle_at_80%_20%,#fffdf8_0%,#fffaea_60%)] pt-28 md:pt-32 lg:flex lg:min-h-svh lg:items-center lg:pb-10 lg:pt-28"
    >
      <div className="container-x grid items-center gap-10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-0">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="text-ink">
            <span className="hh-line block overflow-hidden pb-2 h-display text-terra lg:text-[clamp(2.5rem,min(6.4vw,10svh),5.6rem)]">
              <span className="block" style={delay(0)}>
                Ubud Yoga
              </span>
            </span>{" "}
            <span className="hh-line block overflow-hidden pb-3 h-display text-terra lg:text-[clamp(2.5rem,min(6.4vw,10svh),5.6rem)]">
              <span className="block" style={delay(1)}>
                Ashram
              </span>
            </span>{" "}
            <span className="hh-line block overflow-hidden text-[clamp(1.2rem,2.4vw,1.85rem)] font-bold uppercase leading-tight tracking-[0.04em]">
              <span className="block" style={delay(2)}>
                Best Yoga Teacher Training in Bali, Indonesia
              </span>
            </span>
          </h1>

          <p className="hh-fade mx-auto mt-5 max-w-xl text-lg text-muted" style={delay(0)}>
            Namaste from our international yoga school — Yoga Alliance certified training among Ubud&apos;s temples, jungle
            and rice fields.
          </p>

          <div className="hh-fade mt-7 grid gap-3 sm:flex sm:flex-wrap sm:justify-center" style={delay(1)}>
            <ButtonLink href="#courses">Explore courses</ButtonLink>
            <EnquireButton variant="outline" arrow={false} />
          </div>

          <div className="hh-fade mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-left" style={delay(2)}>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["/Teacher-img/arvind-new.webp", "/Teacher-img/sanjeev-new.webp", "/Teacher-img/upendra-new.webp"].map((s) => (
                  <Image
                    key={s}
                    src={s}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover object-top ring-2 ring-cream"
                  />
                ))}
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1 text-terra" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-ink">
                  <b>{rating.score}</b> from {rating.total} student reviews
                </p>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-line sm:block" aria-hidden />
            <div className="flex items-center gap-2.5">
              <Image src="/image/yoga.webp" alt="" width={44} height={44} className="size-11 object-contain" />
              <p className="text-sm leading-tight text-ink">
                <b>RYS 200 · RYS 300 · YACEP</b>
                <br />
                <span className="text-muted">Yoga Alliance, USA</span>
              </p>
            </div>
          </div>
        </div>

        <div className="hh-visual relative mx-auto w-full max-w-[36rem] lg:max-w-[min(100%,calc(100svh-9rem))]">
          {/* organic coral backdrop */}
          <svg aria-hidden viewBox="0 0 600 600" className="absolute -inset-[6%] size-[112%] text-coral/15">
            <path
              fill="currentColor"
              className="origin-center motion-safe:animate-[spin_60s_linear_infinite]"
              style={{ transformBox: "fill-box" }}
              d="M421 89c56 40 99 104 103 173s-31 142-86 192-130 76-201 63-139-64-167-131 0-150 46-214 115-110 179-120 70 0 126 37z"
            />
          </svg>

          <div className="hh-pop relative" style={delay(0)}>
            <Pic
              src="/gallery/gallery_img5_1787394351.webp"
              alt="Morning meditation in a flower garden above the misty hills of Ubud"
              priority
              className="aspect-[4/3] rounded-[2.5rem] shadow-[var(--shadow-lift)] lg:aspect-square"
              sizes="(min-width: 1024px) 40vw, 92vw"
            />
          </div>

          <div className="hh-pop absolute -left-3 bottom-[10%] w-[38%] sm:-left-8" style={delay(1)}>
            <div className="hh-float-a rotate-[-5deg] rounded-2xl bg-white p-1.5 shadow-[var(--shadow-lift)]">
              <Pic
                src="/gallery/113of91_1783927245.webp"
                alt="A blessing during the opening ceremony"
                className="aspect-[5/4] rounded-xl"
                sizes="(min-width: 1024px) 15vw, 36vw"
              />
            </div>
          </div>
          <div className="hh-pop absolute -right-2 top-[7%] hidden w-[30%] sm:block sm:-right-6" style={delay(2)}>
            <div className="hh-float-b rotate-[5deg] rounded-2xl bg-white p-1.5 shadow-[var(--shadow-lift)]">
              <Pic
                src="/gallery/course_bg_1786942468.webp"
                alt="Meditation beside a Balinese shrine"
                className="aspect-[4/5] rounded-xl"
                sizes="(min-width: 1024px) 12vw, 28vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
