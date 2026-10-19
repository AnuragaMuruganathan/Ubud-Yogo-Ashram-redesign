import type { Page } from "../types";

const page: Page = {
  slug: "best-yoga-teacher-in-bali",
  meta: {
    title: "Meet Our Yoga Teachers in Ubud, Bali | Ubud Yoga Ashram",
    description:
      "Meet the experienced yoga teachers and gurus at Ubud Yoga Ashram, Bali. Learn from certified instructors trained in Hatha, Ashtanga, Vinyasa and traditional Balinese healing practices.",
  },
  kind: "info",
  blocks: [
    {
      type: "hero",
      title: "Our Ashram Family",
      subtitle: "Mentors who live the teachings they share, blending Hatha and Ashtanga for every level.",
      image: {
        src: "/gallery/DSC03581_1783927169.webp",
        alt: "Partner yoga practice in the ashram garden",
      },
    },
    {
      type: "teachers",
      title: "Meet Our Teachers",
      items: [
        {
          name: "Yogi Arvind Singh",
          role: "Founder",
          image: {
            src: "/Teacher-img/arvind-new.webp",
            alt: "Portrait of Yogi Arvind Singh, founder of Ubud Yoga Ashram",
          },
          years: "10+",
          education: [
            "Master's in Yogic Science",
            "6 Months Diploma in Yogic Science",
            "E-RYT Registered Yoga Teacher",
            "RPYT - Registered Prenatal Yoga Teacher",
            "YACEP Continuing Education Provider, Yoga Alliance",
          ],
          expertise: [
            "Hatha Yoga and its philosophy",
            "Iyengar Yoga and its philosophy",
            "Alignment & Adjustment",
            "Pranayama Philosophy",
          ],
          bio: "Founded the ashram in 2019 and teaches Hatha and alignment with love and patience. Trained in Hatha, Iyengar, Yin and restorative yoga therapy.",
        },
        {
          name: "Guru Sanjeev Ji",
          role: "Yoga Philosophy & Meditation",
          image: {
            src: "/Teacher-img/teacher_1779540324.webp",
            alt: "Portrait of Guru Sanjeev Ji, yoga philosophy and meditation teacher",
          },
          years: "20+",
          education: [
            "MSc & PhD in Yogic Science & Human Consciousness",
            "B.N.Y.S. in Yoga & Naturopathy",
            "Doctor in Yoga Therapy & Naturopathy",
            "500 E-RYT Certification from Yoga Alliance",
          ],
          expertise: [
            "Yoga History & Philosophy",
            "Kundalini Yoga & Yogic Physiology",
            "Meditation",
            "Ayurveda & Naturopathy",
          ],
          bio: "A 7th-generation Himalayan yogi sharing Vedic and yogic science since 1995. He learned from masters including Swami Satyananda and Baba Neem Karori.",
        },
        {
          name: "Guru Keshav Dev Ji",
          role: "Teacher",
          image: { src: "/Teacher-img/keshav-ji.webp", alt: "Portrait of Guru Keshav Dev Ji" },
          years: "20+",
        },
        {
          name: "Guru Upendra Ji",
          role: "Teacher",
          image: { src: "/Teacher-img/upendra-new.webp", alt: "Portrait of Guru Upendra Ji" },
          years: "20+",
        },
        {
          name: "Guru Ritesh Ji",
          role: "Teacher",
          image: { src: "/Teacher-img/ritesh-new.webp", alt: "Portrait of Guru Ritesh Ji" },
          years: "8+",
        },
        {
          name: "Guru Naveen Ji",
          role: "Teacher",
          image: { src: "/Teacher-img/naveen-new.webp", alt: "Portrait of Guru Naveen Ji" },
          years: "5+",
        },
        {
          name: "Guru Gagandeep Ji",
          role: "Teacher",
          image: { src: "/Teacher-img/gagan-new.webp", alt: "Portrait of Guru Gagandeep Ji" },
          years: "5+",
        },
      ],
    },
    { type: "shared", key: "reviews" },
    { type: "shared", key: "reach" },
  ],
};

export default page;
