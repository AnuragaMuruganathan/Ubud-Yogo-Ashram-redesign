// Content schema for every page. Pages are an ordered list of blocks rendered by
// components/blocks/BlockRenderer. Copy rules: no eyebrow/kicker headings, every
// text line short (≈ 25 words max), keep only what a visitor needs.

export type Img = { src: string; alt: string };

export type Fact = { label: string; value: string };

export type HeroBlock = {
  type: "hero";
  title: string;
  /** one short line under the title */
  subtitle?: string;
  image: Img;
  /** optional collage images shown beside / under the hero (course pages) */
  collage?: Img[];
  facts?: Fact[];
  /** primary CTA defaults to "Enquire now" (opens the enquiry modal) */
  cta?: { label: string; href: string };
};

export type IntroBlock = {
  type: "intro";
  title: string;
  /** 1–3 short lines */
  lines: string[];
  bullets?: string[];
  images?: Img[];
  /** which side the image sits on (desktop) */
  imageSide?: "left" | "right";
};

export type FactsBlock = { type: "facts"; items: Fact[] };

export type CardsBlock = {
  type: "cards";
  title: string;
  lead?: string;
  items: { title: string; text?: string; image?: Img; meta?: string }[];
  /** visual variant: image cards, icon-less text tiles, or numbered steps */
  variant?: "image" | "tile" | "steps";
  columns?: 2 | 3 | 4;
};

export type TimelineBlock = {
  type: "timeline";
  title: string;
  items: { title: string; date?: string; text?: string }[];
};

export type SyllabusBlock = {
  type: "syllabus";
  title: string;
  modules: {
    name: string;
    /** one short line */
    intro?: string;
    groups: { title: string; items: string[] }[];
  }[];
};

export type ScheduleBlock = {
  type: "schedule";
  title: string;
  rows: { time: string; activity: string }[];
};

export type DatesBlock = {
  type: "dates";
  title: string;
  duration?: string;
  dates: { range: string; status?: string }[];
  fees: { label: string; price: string }[];
  note?: string;
};

export type ListsBlock = {
  type: "lists";
  title?: string;
  lists: { title: string; items: string[]; tone?: "positive" | "negative" | "neutral" }[];
};

export type GalleryBlock = { type: "gallery"; title?: string; images: Img[] };

export type CertificationBlock = {
  type: "certification";
  title: string;
  lines: string[];
  bullets?: string[];
  images: Img[];
};

export type AccordionBlock = {
  type: "accordion";
  title: string;
  lead?: string;
  items: { q: string; a: string; list?: string[] }[];
};

export type TeacherProfile = {
  name: string;
  role?: string;
  image: Img;
  years?: string;
  education?: string[];
  expertise?: string[];
  bio?: string;
};

export type TeachersBlock = { type: "teachers"; title: string; items: TeacherProfile[] };

export type QuoteBlock = { type: "quote"; text: string; translation?: string; by?: string };

export type AccountsBlock = {
  type: "accounts";
  title: string;
  methods?: { title: string; text: string; image?: Img }[];
  accounts: { title: string; rows: Fact[] }[];
  notes?: string[];
};

export type ArticleBlock = {
  type: "article";
  sections: { heading?: string; paras?: string[]; bullets?: string[] }[];
};

export type VideoBlock = { type: "video"; title: string; youtubeId: string; lines?: string[] };

/** Sections shared site-wide; their content lives in content/shared.ts */
export type SharedKey =
  | "courses"
  | "shortCourses"
  | "alliance"
  | "gurus"
  | "teachers"
  | "reviews"
  | "blog"
  | "faqHome"
  | "charity"
  | "reach";

export type SharedBlock = { type: "shared"; key: SharedKey };

export type Block =
  | HeroBlock
  | IntroBlock
  | FactsBlock
  | CardsBlock
  | TimelineBlock
  | SyllabusBlock
  | ScheduleBlock
  | DatesBlock
  | ListsBlock
  | GalleryBlock
  | CertificationBlock
  | AccordionBlock
  | TeachersBlock
  | QuoteBlock
  | AccountsBlock
  | ArticleBlock
  | VideoBlock
  | SharedBlock;

export type Page = {
  slug: string;
  /** <title> and meta description carried over from the live page */
  meta: { title: string; description: string };
  kind: "course" | "short-course" | "info" | "blog-index" | "post" | "payment";
  /** blog posts only */
  post?: { title: string; date?: string; excerpt: string; cover: Img; category?: string };
  blocks: Block[];
};
