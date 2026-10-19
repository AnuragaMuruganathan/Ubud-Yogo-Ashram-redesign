import { HomeHero } from "@/components/sections/HomeHero";
import { Ribbon } from "@/components/sections/Ribbon";
import { AboutSection } from "@/components/sections/AboutSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { ShortCourses } from "@/components/sections/ShortCourses";
import { Alliance } from "@/components/sections/Alliance";
import { Teachers } from "@/components/sections/Teachers";
import { Reviews } from "@/components/sections/Reviews";
import { BlogCards } from "@/components/sections/BlogCards";
import { FaqSection } from "@/components/sections/FaqSection";
import { Charity } from "@/components/sections/Charity";
import { Reach } from "@/components/sections/Reach";
import { ribbon } from "@/content/shared";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Ribbon images={ribbon} />
      <AboutSection />
      <CoursesSection />
      <ShortCourses />
      <Alliance />
      <Teachers />
      <Reviews />
      <BlogCards />
      <FaqSection />
      <Charity />
      <Reach />
    </>
  );
}
