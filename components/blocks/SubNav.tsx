"use client";

import { useEffect, useRef, useState } from "react";
import { scrollBehavior } from "@/components/providers/MotionProvider";

/** Sticky in-page navigation for long course pages. */
export function SubNav({ links }: { links: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [links]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: scrollBehavior() });
  }, [active]);

  return (
    <nav aria-label="On this page" className="sticky top-20 z-40 border-y border-line bg-cream/95 backdrop-blur-xl md:top-24">
      <ul ref={listRef} className="no-scrollbar container-x flex gap-1 overflow-x-auto py-2">
        {links.map((l) => (
          <li key={l.id} data-id={l.id} className="shrink-0">
            <a
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors ${
                active === l.id ? "bg-terra text-white" : "text-ink/75 hover:bg-white hover:text-terra"
              }`}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
