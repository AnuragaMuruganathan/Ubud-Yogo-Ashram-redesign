import { Accordion } from "@/components/ui/Accordion";
import { Pic } from "@/components/ui/Pic";
import { ButtonLink } from "@/components/ui/Button";
import { faqHome } from "@/content/shared";
import { site } from "@/content/site";

export function FaqSection() {
  return (
    <section className="section-y bg-cream">
      <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="flex flex-col">
          <h2 className="h-section" data-reveal>
            Your Bali Yoga Teacher Training Questions, Answered
          </h2>
          <p className="mt-4 text-lg text-muted" data-reveal>
            Everything to know before stepping onto the mat.
          </p>
          <div className="mt-6 flex flex-wrap gap-3" data-reveal>
            <ButtonLink href="/frequently-asked-questions">All FAQs</ButtonLink>
            <ButtonLink href={site.whatsapp} variant="outline" arrow={false}>
              Ask on WhatsApp
            </ButtonLink>
          </div>
          <Pic
            src="/gallery/values_img1_1786950093.webp"
            alt="Students practising together in the ashram garden"
            className="mt-8 hidden flex-1 rounded-[1.5rem] lg:block lg:min-h-64"
            sizes="35vw"
          />
        </div>
        <div data-reveal>
          <Accordion items={faqHome} numbered />
        </div>
      </div>
    </section>
  );
}
