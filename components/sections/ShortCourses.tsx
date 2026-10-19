import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Pic } from "@/components/ui/Pic";
import { Title } from "@/components/ui/Title";
import { shortCourses } from "@/content/shared";

// bento spans: two wide tiles on top, three below
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function ShortCourses() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <Title lead="Specialised Yoga Alliance certified courses alongside your journey.">Short Courses in Ubud, Bali</Title>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {shortCourses.map((c, i) => (
            <li key={c.title} className={`${spans[i]} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`} data-reveal>
              <Link
                href={c.href}
                className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-[1.5rem] p-6 text-white md:h-80"
              >
                <Pic
                  src={c.image}
                  alt=""
                  className="!absolute inset-0"
                  sizes={i < 2 ? "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5 transition-opacity duration-500 group-hover:from-terra-deep/90" />
                <Image
                  src={c.badge}
                  alt=""
                  width={60}
                  height={60}
                  className="absolute right-5 top-5 size-14 object-contain drop-shadow-lg"
                />
                <div className="relative">
                  <h3 className="text-2xl font-bold md:text-[1.75rem]">{c.title} Course</h3>
                  <p className="mt-1.5 max-w-md text-white/90">{c.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                    View course
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
