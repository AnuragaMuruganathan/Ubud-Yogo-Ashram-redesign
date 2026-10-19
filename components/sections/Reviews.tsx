import { Star } from "lucide-react";
import { Title } from "@/components/ui/Title";
import { googleReviews, rating } from "@/content/shared";

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}

function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <div className="flex gap-0.5 text-[#F4B400]" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} aria-hidden className={`${className} ${i < Math.round(value) ? "fill-current" : "text-line"}`} />
      ))}
    </div>
  );
}

/** Social proof in one place: overall rating + platform scores, then a readable grid of Google reviews. */
export function Reviews({ tone = "cream" }: { tone?: "white" | "cream" }) {
  const shown = googleReviews.slice(0, 6);
  const card = tone === "cream" ? "bg-white" : "bg-cream";

  return (
    <section className={`section-y ${tone === "cream" ? "bg-cream" : "bg-white"}`}>
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-(--sticky-top) lg:self-start">
          <Title lead={rating.line} className="!mb-0">
            Loved by Students Worldwide
          </Title>
          <div className="mt-6 flex items-center gap-5" data-reveal>
            <p className="text-[5rem] font-bold leading-none tracking-tight text-terra md:text-[6rem]">{rating.score}</p>
            <div>
              <Stars value={Number(rating.score)} className="size-5" />
              <p className="mt-1.5 font-bold">Average rating</p>
              <p className="text-muted">from {rating.total} reviews</p>
            </div>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2.5" data-reveal>
            {rating.platforms.map((p) => (
              <li key={p.name} className={`flex items-center justify-between rounded-xl px-4 py-3 ring-1 ring-line ${card}`}>
                <span className="font-medium">{p.name}</span>
                <span className="flex items-center gap-1 font-bold text-terra">
                  <Star aria-hidden className="size-4 fill-[#F4B400] text-[#F4B400]" />
                  {p.score}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid content-start gap-4 sm:grid-cols-2">
          {shown.map((r) => (
            <li key={r.name} data-reveal>
              <figure className={`flex h-full flex-col rounded-2xl p-5 ring-1 ring-line ${card}`}>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush font-bold text-terra" aria-hidden>
                    {r.name[0]}
                  </span>
                  <figcaption className="flex-1 leading-tight">
                    <span className="block font-bold">{r.name}</span>
                    <span className="text-sm text-muted">Google review</span>
                  </figcaption>
                  <GoogleG />
                </div>
                <div className="mt-3">
                  <Stars value={r.stars} />
                </div>
                <blockquote className="mt-2.5 text-[0.97rem] leading-relaxed text-ink/90">{r.text}</blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
