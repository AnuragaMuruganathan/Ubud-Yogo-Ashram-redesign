import Image from "next/image";
import { CertFan } from "@/components/ui/CertFan";
import { certificates, shloka } from "@/content/shared";

export function Alliance() {
  return (
    <section className="section-y relative overflow-hidden bg-terra-deep text-white">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -left-20 -top-24 size-[28rem] text-white/[0.06]">
        <path
          fill="currentColor"
          d="M100 20c8 22 8 42 0 62-8-20-8-40 0-62Zm0 62c18-14 38-20 60-18-12 18-32 26-60 18Zm0 0c-18-14-38-20-60-18 12 18 32 26 60 18Zm0 0c26-4 48 2 68 18-24 6-46 2-68-18Zm0 0c-26-4-48 2-68 18 24 6 46 2 68-18Z"
        />
      </svg>
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="h-section" data-reveal>
            Accredited by Yoga Alliance, USA
          </h2>
          <p className="mt-4 text-lg text-white/90" data-reveal>
            Graduate as RYT 100, 200, 300 or 500 and teach anywhere in the world.
          </p>
          <figure className="mt-8 border-l-2 border-coral pl-5" data-reveal>
            <blockquote lang="sa" className="font-devanagari text-xl leading-relaxed text-white md:text-2xl">
              {shloka.text}
            </blockquote>
            <figcaption className="mt-3 text-white/85">{shloka.translation}</figcaption>
          </figure>
        </div>

        <div>
          <CertFan images={certificates} />
          <div className="mt-4 rounded-2xl bg-white px-5 py-4" data-reveal>
            <Image
              src="/gallery/yoga-alliance-logo.webp"
              alt="Yoga Alliance — RYS 200, RYS 300, YACEP and RPYS registered school"
              width={1050}
              height={136}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
