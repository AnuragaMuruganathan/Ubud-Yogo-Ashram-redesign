/** Section heading — a single strong title (no eyebrow) with an optional one-line lead. */
export function Title({
  children,
  lead,
  align = "left",
  tone = "dark",
  className = "",
  as: Tag = "h2",
  aside,
}: {
  children: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2" | "h3";
  /** right-aligned slot (e.g. carousel controls / link) */
  aside?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div
      className={`mb-7 flex flex-col gap-4 md:mb-9 ${
        aside ? "md:flex-row md:items-end md:justify-between" : ""
      } ${center ? "items-center text-center" : ""} ${className}`}
    >
      <div className={center ? "mx-auto max-w-3xl" : "max-w-3xl"} data-reveal>
        <Tag className={`h-section ${tone === "light" ? "text-white" : "text-ink"}`}>{children}</Tag>
        {lead && (
          <p className={`mt-3 text-base md:text-lg ${tone === "light" ? "text-white/80" : "text-muted"}`}>{lead}</p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
