"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { scrollBehavior } from "@/components/providers/MotionProvider";

/** Native scroll-snap carousel with accessible prev/next controls. */
export function Carousel({
  children,
  label,
  header,
  itemClass = "w-[78vw] sm:w-[18rem]",
}: {
  children: React.ReactNode[];
  label: string;
  header?: React.ReactNode;
  itemClass?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const item = el.querySelector("li");
    const step = item ? item.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: scrollBehavior() });
  };

  const btn =
    "grid size-12 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition hover:bg-terra hover:text-white hover:ring-terra disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <div className="container-x mb-7 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between">
        {header}
        <div className="flex shrink-0 gap-2">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edges.start} aria-label={`Previous — ${label}`}>
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edges.end} aria-label={`Next — ${label}`}>
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <ul
        ref={ref}
        onScroll={update}
        aria-label={label}
        className="no-scrollbar track-x flex snap-x snap-mandatory gap-4 overflow-x-auto"
      >
        {children.map((child, i) => (
          <li key={i} className={`shrink-0 snap-start ${itemClass}`}>
            {child}
          </li>
        ))}
      </ul>
    </div>
  );
}
