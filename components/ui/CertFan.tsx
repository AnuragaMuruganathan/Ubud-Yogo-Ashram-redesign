import { Pic, assetUrl } from "./Pic";
import type { Img } from "@/content/types";

/**
 * Certificates laid flat (no overlap/rotation) so they're legible:
 * the first one large, the rest in a row beneath; each opens full size.
 */
export function CertFan({ images }: { images: Img[] }) {
  const [lead, ...rest] = images.slice(0, 3);
  if (!lead) return null;
  const tile = "block overflow-hidden rounded-xl bg-white p-1.5 shadow-[var(--shadow-soft)] ring-1 ring-black/5 md:p-2";
  return (
    <div className="grid gap-3" data-reveal>
      <a href={assetUrl(lead.src)} target="_blank" rel="noopener" className={tile} aria-label={`${lead.alt} — open full size`}>
        <Pic src={lead.src} alt={lead.alt} className="aspect-[3/2] rounded-lg" imgClassName="!object-contain bg-white" sizes="(min-width: 1024px) 40vw, 90vw" />
      </a>
      {rest.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {rest.map((c) => (
            <a key={c.src} href={assetUrl(c.src)} target="_blank" rel="noopener" className={tile} aria-label={`${c.alt} — open full size`}>
              <Pic src={c.src} alt={c.alt} className="aspect-[3/2] rounded-lg" imgClassName="!object-contain bg-white" sizes="(min-width: 1024px) 20vw, 45vw" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
