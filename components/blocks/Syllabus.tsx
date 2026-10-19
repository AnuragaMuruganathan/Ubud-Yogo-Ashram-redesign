"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Accordion } from "@/components/ui/Accordion";
import type { SyllabusBlock } from "@/content/types";

type Module = SyllabusBlock["modules"][number];

function ModuleBody({ m }: { m: Module }) {
  return (
    <div>
      {m.intro && <p className="text-[1.02rem] text-muted">{m.intro}</p>}
      {m.groups.length > 0 && (
        <div className={`mt-5 grid gap-6 ${m.groups.length > 1 ? "md:grid-cols-2" : ""}`}>
          {m.groups.map((g) => (
            <div key={g.title}>
              <h4 className="label-caps text-terra">{g.title}</h4>
              <ul className={`mt-3 grid gap-2 ${m.groups.length === 1 && g.items.length > 6 ? "sm:grid-cols-2" : ""}`}>
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[0.95rem] text-ink">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Curriculum — vertical module list + sticky panel on desktop, accordion on mobile. */
export function Syllabus({ block, cream }: { block: SyllabusBlock; cream: boolean }) {
  const [active, setActive] = useState(0);
  const m = block.modules[active];

  return (
    <>
      <div className="lg:hidden" data-reveal>
        <Accordion numbered items={block.modules.map((mod) => ({ q: mod.name, a: <ModuleBody m={mod} /> }))} />
      </div>

      <div className="hidden items-start gap-6 lg:grid lg:grid-cols-[19rem_1fr]" data-reveal>
        <div
          role="tablist"
          aria-label={block.title}
          aria-orientation="vertical"
          className={`grid gap-1 rounded-[1.75rem] p-2 ring-1 ring-line ${cream ? "bg-white" : "bg-cream"}`}
        >
          {block.modules.map((mod, i) => (
            <button
              key={mod.name}
              role="tab"
              id={`syl-tab-${i}`}
              aria-selected={i === active}
              aria-controls="syl-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const next = (i + (e.key === "ArrowDown" ? 1 : -1) + block.modules.length) % block.modules.length;
                  setActive(next);
                  document.getElementById(`syl-tab-${next}`)?.focus();
                }
              }}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-left text-[0.95rem] transition-colors ${
                i === active ? "bg-terra text-white" : "text-ink hover:bg-blush/60 hover:text-terra"
              }`}
            >
              <span className={`w-6 shrink-0 text-xs font-bold tabular-nums ${i === active ? "text-white/80" : "text-terra"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-medium">{mod.name}</span>
            </button>
          ))}
        </div>

        <div
          id="syl-panel"
          role="tabpanel"
          aria-labelledby={`syl-tab-${active}`}
          className={`min-h-[18rem] rounded-[1.75rem] p-8 ring-1 ring-line lg:sticky lg:top-(--sticky-top) ${cream ? "bg-white" : "bg-cream"}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="label-caps text-terra">
                Module {String(active + 1).padStart(2, "0")} of {block.modules.length}
              </p>
              <h3 className="mt-2 text-3xl font-bold">{m.name}</h3>
              <div className="mt-4">
                <ModuleBody m={m} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
