"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type AccordionItem = { q: string; a?: React.ReactNode };

/**
 * Single-open accordion. Answers always stay in the DOM (crawlable, findable) and collapse with a
 * grid-rows transition; closed panels are inert so they're skipped by Tab and screen readers.
 */
export function Accordion({
  items,
  defaultOpen = 0,
  numbered = false,
  className = "",
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  numbered?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <ul className={`divide-y divide-line overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-line ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-cream/60 md:px-6"
              >
                {numbered && (
                  <span className="w-7 shrink-0 text-sm font-bold text-terra">{String(i + 1).padStart(2, "0")}</span>
                )}
                <span className={`flex-1 text-[1.02rem] font-medium md:text-lg ${isOpen ? "text-terra" : "text-ink"}`}>{item.q}</span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,rotate] duration-300 ${
                    isOpen ? "rotate-45 bg-terra text-white" : "bg-cream text-terra"
                  }`}
                  aria-hidden
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            {item.a && (
              <div
                id={`${id}-p${i}`}
                role="region"
                aria-labelledby={`${id}-b${i}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out-soft)] ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className={`px-5 pb-5 text-muted md:px-6 ${numbered ? "md:pl-[4.25rem]" : ""}`}>{item.a}</div>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
