import { HeartHandshake } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import { EnquireButton } from "@/components/layout/Enquiry";
import { charity } from "@/content/shared";

export function Charity() {
  return (
    <section className="section-y bg-blush">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-2">
          <Pic
            src={charity.image.src}
            alt={charity.image.alt}
            className="min-h-80 bg-white lg:min-h-full"
            imgClassName="!object-contain p-4"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="p-7 md:p-10 lg:p-12">
            <span className="grid size-12 place-items-center rounded-full bg-blush text-terra" aria-hidden>
              <HeartHandshake className="size-6" />
            </span>
            <h2 className="h-section mt-5" data-reveal>
              {charity.title}
            </h2>
            <p className="mt-3 text-lg text-muted" data-reveal>
              {charity.line}
            </p>
            <ul className="mt-6 grid gap-3" data-reveal>
              {charity.points.map((p, i) => (
                <li key={p} className="flex gap-4 border-t border-line pt-3">
                  <span className="text-sm font-bold text-terra">{String(i + 1).padStart(2, "0")}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7" data-reveal>
              <EnquireButton>Give proudly — join us</EnquireButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
