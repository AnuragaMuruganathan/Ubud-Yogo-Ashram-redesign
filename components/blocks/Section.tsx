export type Tone = "white" | "cream";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Block wrapper — consistent tight vertical rhythm, alternating tones set by the renderer. */
export function Section({
  tone = "white",
  id,
  className = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`section-y ${tone === "cream" ? "bg-cream" : "bg-white"} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}
