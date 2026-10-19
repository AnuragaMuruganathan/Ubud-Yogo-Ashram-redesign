import Image from "next/image";
import { Title } from "@/components/ui/Title";
import { assetUrl } from "@/components/ui/Pic";
import { gurus } from "@/content/shared";

/**
 * Guru lineage — compact portrait grid. The source portraits are small (150px),
 * so they're shown as 7rem medallions rather than stretched into large cards.
 */
export function Gurus({ tone = "cream" }: { tone?: "white" | "cream" }) {
  return (
    <section className={`section-y ${tone === "cream" ? "bg-cream" : "bg-white"}`}>
      <div className="container-x">
        <Title>{gurus.title}</Title>
        <ol className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {gurus.items.map((g, i) => (
            <li key={g.name} className="flex items-start gap-4" data-reveal>
              <div className="relative shrink-0">
                <Image
                  src={assetUrl(g.image)}
                  alt={g.name}
                  width={112}
                  height={112}
                  className="size-24 rounded-full bg-sand object-cover object-top ring-4 ring-white md:size-28"
                />
                <span
                  aria-hidden
                  className={`absolute -bottom-1 -right-1 grid size-9 place-items-center rounded-full bg-terra text-sm font-bold text-white ring-4 ${tone === "cream" ? "ring-cream" : "ring-white"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="pt-2">
                <h3 className="text-lg font-bold leading-snug">{g.name}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{g.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
