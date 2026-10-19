import type { Block, Page, SharedKey } from "@/content/types";
import { PageHero } from "./PageHero";
import { Section, slugify, type Tone } from "./Section";
import { Syllabus } from "./Syllabus";
import { SubNav } from "./SubNav";
import { Title } from "@/components/ui/Title";
import {
  AccordionView,
  AccountsView,
  ArticleView,
  CardsView,
  CertificationView,
  DatesView,
  FactsView,
  GalleryView,
  IntroView,
  ListsView,
  QuoteView,
  ScheduleView,
  TeachersView,
  TimelineView,
  VideoView,
} from "./Blocks";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { ShortCourses } from "@/components/sections/ShortCourses";
import { Alliance } from "@/components/sections/Alliance";
import { Gurus } from "@/components/sections/Gurus";
import { Teachers } from "@/components/sections/Teachers";
import { Reviews } from "@/components/sections/Reviews";
import { BlogCards, PostGrid } from "@/components/sections/BlogCards";
import { FaqSection } from "@/components/sections/FaqSection";
import { Charity } from "@/components/sections/Charity";
import { Reach } from "@/components/sections/Reach";

/** Shared sections with a fixed background; the rest take the alternating tone. */
const fixedTone: Partial<Record<SharedKey, string>> = {
  courses: "cream",
  shortCourses: "white",
  alliance: "dark",
  faqHome: "cream",
  charity: "blush",
};

function SharedSection({ k, page, tone }: { k: SharedKey; page: Page; tone: Tone }) {
  switch (k) {
    case "courses":
      return <CoursesSection showBenefits={false} />;
    case "shortCourses":
      return <ShortCourses />;
    case "alliance":
      return <Alliance />;
    case "gurus":
      return <Gurus tone={tone} />;
    case "teachers":
      return <Teachers title="Learn from Our Teachers" tone={tone} />;
    case "reviews":
      return <Reviews tone={tone} />;
    case "blog":
      return <BlogCards exclude={page.slug} tone={tone} />;
    case "faqHome":
      return <FaqSection />;
    case "charity":
      return <Charity />;
    case "reach":
      return <Reach tone={tone} />;
  }
}

/** Short labels for the sticky course sub-nav. */
const navLabel = (b: Block): string | null => {
  switch (b.type) {
    case "syllabus":
      return "Curriculum";
    case "schedule":
      return "Daily Schedule";
    case "dates":
      return "Dates & Fees";
    case "accordion":
      return /question|faq/i.test(b.title) ? "FAQ" : /travel/i.test(b.title) ? "Travel Guide" : null;
    case "cards":
      return /complimentary|session/i.test(b.title) ? "Extras" : null;
    default:
      return null;
  }
};

export function BlockRenderer({ page }: { page: Page }) {
  const [first, ...rest] = page.blocks;
  const hero = first?.type === "hero" ? first : null;
  const body = hero ? rest : page.blocks;
  const datesBlock = body.find((b) => b.type === "dates");
  const course = hero && (page.kind === "course" || page.kind === "short-course") ? hero.title : undefined;

  const subLinks =
    page.kind === "course" || page.kind === "short-course"
      ? body
          .map((b) => {
            const label = navLabel(b);
            return label && "title" in b && b.title ? { id: slugify(b.title), label } : null;
          })
          .filter((x): x is { id: string; label: string } => !!x)
          .filter((x, i, arr) => arr.findIndex((y) => y.label === x.label) === i)
      : [];

  // alternate white / cream across every section (shared ones included) so neighbours never share a background
  let prev = "cream"; // the hero is cream
  let accordionSeen = false;
  const nextTone = (): Tone => {
    const tone: Tone = prev === "white" ? "cream" : "white";
    prev = tone;
    return tone;
  };

  return (
    <>
      {hero && <PageHero block={hero} page={page} datesAnchor={datesBlock && "title" in datesBlock ? slugify(datesBlock.title) : undefined} />}
      {subLinks.length > 2 && <SubNav links={subLinks} />}

      {/* blog index: the articles come first, right under the hero */}
      {page.kind === "blog-index" && (
        <Section tone={nextTone()}>
          <Title>Latest articles</Title>
          <PostGrid featured />
        </Section>
      )}

      {body.map((b, i) => {
        if (b.type === "shared") {
          const fixed = fixedTone[b.key];
          let tone: Tone = "white";
          if (fixed) prev = fixed;
          else tone = nextTone();
          return <SharedSection key={i} k={b.key} page={page} tone={tone} />;
        }
        if (b.type === "hero") return null;
        const tone = nextTone();
        switch (b.type) {
          case "intro":
            return <IntroView key={i} block={b} tone={tone} />;
          case "facts":
            return <FactsView key={i} block={b} tone={tone} />;
          case "cards":
            return <CardsView key={i} block={b} tone={tone} />;
          case "timeline":
            return <TimelineView key={i} block={b} tone={tone} />;
          case "syllabus":
            return (
              <Section key={i} tone={tone} id={slugify(b.title)}>
                <Title>{b.title}</Title>
                <Syllabus block={b} cream={tone === "cream"} />
              </Section>
            );
          case "schedule":
            return <ScheduleView key={i} block={b} tone={tone} />;
          case "dates":
            return <DatesView key={i} block={b} tone={tone} course={course} />;
          case "lists":
            return <ListsView key={i} block={b} tone={tone} />;
          case "gallery":
            return <GalleryView key={i} block={b} tone={tone} />;
          case "certification":
            return <CertificationView key={i} block={b} tone={tone} />;
          case "accordion": {
            const first = !accordionSeen;
            accordionSeen = true;
            return <AccordionView key={i} block={b} tone={tone} cta={first} />;
          }
          case "teachers":
            return <TeachersView key={i} block={b} tone={tone} />;
          case "quote":
            return <QuoteView key={i} block={b} tone={tone} />;
          case "accounts":
            return <AccountsView key={i} block={b} tone={tone} />;
          case "article":
            return <ArticleView key={i} block={b} tone={tone} />;
          case "video":
            return <VideoView key={i} block={b} tone={tone} />;
        }
      })}

    </>
  );
}
