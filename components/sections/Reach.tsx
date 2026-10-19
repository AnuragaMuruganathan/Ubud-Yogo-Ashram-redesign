import { Plane, Car, Bike, MapPin, Map } from "lucide-react";
import { reach } from "@/content/shared";
import { site } from "@/content/site";

const icons = [Plane, Car, Bike];

export function Reach({ tone = "white" }: { tone?: "white" | "cream" }) {
  const card = tone === "cream" ? "bg-white" : "bg-cream";
  return (
    <section className={`section-y ${tone === "cream" ? "bg-cream" : "bg-white"}`}>
      <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div>
          <h2 className="h-section" data-reveal>
            {reach.title}
          </h2>
          <ul className="mt-6 grid gap-3">
            {reach.items.map((r, i) => {
              const Icon = icons[i];
              return (
                <li key={r.title} className={`flex gap-4 rounded-2xl p-5 ${card}`} data-reveal>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-terra ring-1 ring-line">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{r.title}</span>
                    <span className="mt-0.5 block text-muted">{r.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <a
            href={site.mapLink}
            target="_blank"
            rel="noopener"
            className="mt-4 flex items-start gap-3 rounded-2xl p-2 text-[0.95rem] text-ink hover:text-terra"
            data-reveal
          >
            <MapPin className="mt-0.5 size-5 shrink-0 text-terra" aria-hidden />
            {site.address}
          </a>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-[1.5rem] bg-sand ring-1 ring-line" data-reveal="scale">
          {/* shown until the lazy map paints over it */}
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-2 p-6 text-center text-muted" aria-hidden>
            <Map className="size-8 text-terra" />
            <p className="max-w-xs text-sm">{site.address}</p>
          </div>
          <iframe
            src={site.mapEmbed}
            title="Map — Ubud Yoga Ashram, Bali"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative size-full min-h-80 border-0 grayscale-[30%]"
          />
        </div>
      </div>
    </section>
  );
}
