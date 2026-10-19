import Link from "next/link";
import { Pic } from "@/components/ui/Pic";
import { Carousel } from "@/components/ui/Carousel";
import { ButtonLink } from "@/components/ui/Button";
import { teachers } from "@/content/shared";

export function Teachers({ title = "Meet Our Yoga Teachers in Bali", tone = "white" }: { title?: string; tone?: "white" | "cream" }) {
  return (
    <section className={`section-y overflow-hidden ${tone === "cream" ? "bg-cream" : "bg-white"}`}>
      <Carousel
        label="Yoga teachers"
        itemClass="w-[70vw] sm:w-[16rem] lg:w-[17.5rem]"
        header={
          <div className="max-w-3xl" data-reveal>
            <h2 className="h-section">{title}</h2>
            <p className="mt-3 text-lg text-muted">Traditional masters with decades of practice, teaching from the heart.</p>
          </div>
        }
      >
        {teachers.map((t) => (
          <Link key={t.name} href="/best-yoga-teacher-in-bali" className="group block">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-sand">
              <Pic
                src={t.image}
                alt={t.name}
                className="aspect-[3/4]"
                imgClassName="object-top transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(min-width: 640px) 18rem, 70vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="text-sm text-white/90">{t.years} years teaching</p>
              </div>
            </div>
          </Link>
        ))}
      </Carousel>
      <div className="container-x mt-7">
        <ButtonLink href="/best-yoga-teacher-in-bali" variant="outline">
          Meet all teachers
        </ButtonLink>
      </div>
    </section>
  );
}
