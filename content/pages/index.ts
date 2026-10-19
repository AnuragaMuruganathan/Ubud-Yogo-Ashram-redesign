// Registry of every inner page (generated list — one import per content file).
import type { Page } from "../types";
import p0 from "./100-hour-yoga-teacher-training-in-bali";
import p1 from "./200-hour-yoga-teacher-training-in-bali";
import p2 from "./300-hour-yoga-teacher-training-in-bali";
import p3 from "./500-hour-yoga-teacher-training-in-bali";
import p4 from "./a-first-timers-guide-to-ubud-bali";
import p5 from "./about-yoga-school-in-bali";
import p6 from "./aerial-yoga-teacher-training-in-bali";
import p7 from "./ayurveda-course-in-bali";
import p8 from "./best-yoga-teacher-in-bali";
import p9 from "./blog";
import p10 from "./course-payment";
import p11 from "./food-and-accommodation-in-bali";
import p12 from "./frequently-asked-questions";
import p13 from "./prenatal-postnatal-yoga-teacher-training-in-bali";
import p14 from "./sound-healing-course-in-bali";
import p15 from "./tri-hita-karana-the-balinese-philosophy-of-harmony";
import p16 from "./understanding-the-balinese-hindu-calendar-and-ceremonies";
import p17 from "./visa-requirements-for-yoga-students-traveling-to-bali";
import p18 from "./what-is-an-nyepi-day-of-silence-and-why-It-matters";
import p19 from "./what-is-seva-the-yoga-of-selfless-service";
import p20 from "./what-to-pack-for-a-yoga-ttc-in-bali";
import p21 from "./yin-yoga-teacher-training-in-bali";

export const pages: Page[] = [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18, p19, p20, p21];

export const getPage = (slug: string) => pages.find((p) => p.slug === slug);

/** Blog posts, newest first. */
export const posts = pages
  .filter((p) => p.kind === "post" && p.post)
  .sort((a, b) => Date.parse(b.post!.date ?? "") - Date.parse(a.post!.date ?? ""));
