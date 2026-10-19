"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import type { Img } from "@/content/types";

/** Infinite photo ribbon. Pauses on hover, on keyboard focus, or with the visible pause button. */
export function Ribbon({ images }: { images: Img[] }) {
  const [paused, setPaused] = useState(false);
  const loop = [...images, ...images];
  return (
    <section aria-label="Life at the ashram" className="group relative overflow-hidden py-3">
      <ul
        className={`flex w-max gap-3 animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none ${
          paused ? "[animation-play-state:paused]" : ""
        }`}
      >
        {loop.map((img, i) => (
          <li
            key={i}
            aria-hidden={i >= images.length}
            className={`shrink-0 ${i % 3 === 1 ? "w-[15rem] md:w-[19rem]" : "w-[12rem] md:w-[15rem]"}`}
          >
            <Pic
              src={img.src}
              alt={i >= images.length ? "" : img.alt}
              className="h-52 rounded-2xl md:h-64"
              sizes="(min-width: 768px) 19rem, 15rem"
            />
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Play photo ribbon" : "Pause photo ribbon"}
        className="absolute bottom-6 right-[var(--gutter)] grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-[var(--shadow-soft)] backdrop-blur transition hover:bg-white motion-reduce:hidden"
      >
        {paused ? <Play className="size-4 fill-current" aria-hidden /> : <Pause className="size-4 fill-current" aria-hidden />}
      </button>
    </section>
  );
}
