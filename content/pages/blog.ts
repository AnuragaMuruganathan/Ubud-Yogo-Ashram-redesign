import type { Page } from "../types";

const page: Page = {
  slug: "blog",
  meta: {
    title: "Yoga Blog | Tips, Poses & Wellness from Ubud Yoga Ashram, Bali",
    description:
      "Explore yoga poses, wellness tips, and insights into Balinese spiritual traditions on the Ubud Yoga Ashram blog.",
  },
  kind: "blog-index",
  blocks: [
    {
      type: "hero",
      title: "Stories, Practice & Wisdom from Ubud",
      subtitle: "Guided sequences, teacher interviews, Ayurveda tips and retreat stories for those seeking authentic practice.",
      image: {
        src: "/gallery/course_yin_thumb_1787210835_4270.webp",
        alt: "Yoga practice beside a Balinese pool pavilion",
      },
    },
  ],
};

export default page;
