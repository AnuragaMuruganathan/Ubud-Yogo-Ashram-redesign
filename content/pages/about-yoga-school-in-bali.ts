import type { Page } from "../types";

const page: Page = {
  slug: "about-yoga-school-in-bali",
  meta: {
    title: "About Ubud Yoga Ashram | Yoga School in Bali, Indonesia",
    description:
      "Learn about Ubud Yoga Ashram, a traditional yoga school nestled in Bali's spiritual heart. Discover our story, teaching philosophy, and commitment to authentic Balinese-Hindu inspired yoga.",
  },
  kind: "info",
  blocks: [
    {
      type: "hero",
      title: "Authentic Yoga Teacher Training Ashram in Bali",
      subtitle: "A Yoga Alliance registered, Gurukul-style yoga school in the quiet heart of Ubud.",
      image: {
        src: "/gallery/faq_hero_1786968324.webp",
        alt: "Students practising yoga together at Ubud Yoga Ashram in Bali",
      },
    },
    {
      type: "intro",
      title: "A Warm Welcome to Ubud Yoga Ashram",
      lines: [
        "Namaste! We are a Yoga Alliance (USA) registered school, founded in Bali by yogi Arvind Singh in 2019.",
        "We teach in the traditional Gurukul style and guru-shishya tradition, guided by the idea \"You Become What You Believe.\"",
        "Small classes mean personal attention, and our support continues long after you graduate.",
      ],
      bullets: [
        "Yoga Teacher Training: 100, 200, 300 and 500 hours",
        "Prenatal and Postnatal Yoga Teacher Training",
        "Sound Healing Teacher Training",
        "Yin Yoga Teacher Training",
        "Aerial Yoga Teacher Training",
        "Ayurveda Course",
        "Yoga retreats of 7, 14 and 21 days",
      ],
      images: [
        {
          src: "/gallery/about_intro_1787394064.webp",
          alt: "A student holding a yoga posture during practice at the ashram",
        },
      ],
      imageSide: "right",
    },
    {
      type: "timeline",
      title: "A Journey of Growth & Transformation",
      items: [
        {
          date: "2018",
          title: "Beginning of Our Yoga Journey",
          text: "Our school was founded to share authentic yoga, starting with 10 students.",
        },
        {
          date: "2020",
          title: "Acceptance Into the World",
          text: "Certified by Yoga Alliance, we welcomed our first international students from Europe and the USA.",
        },
        {
          date: "2022",
          title: "Growing as a Community",
          text: "We added 300 and 500 hour trainings and passed 5,000 graduates teaching around the world.",
        },
        {
          date: "2024",
          title: "International Recognition",
          text: "Now counted among the top yoga training schools, with over 10,000 graduates worldwide.",
        },
      ],
    },
    {
      type: "teachers",
      title: "Say Hello to Arvind Singh, Our Founder",
      items: [
        {
          name: "Yogi Arvind Singh",
          role: "Founder",
          image: {
            src: "/Teacher-img/arvind-new.webp",
            alt: "Portrait of Yogi Arvind Singh, founder of Ubud Yoga Ashram",
          },
          years: "10",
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
          bio: "Trained under Guru K.P. Muthiliar Ji, Guru Rudra Dev Ji and Guru Isha Kumaran Ji, Arvind teaches Hatha and alignment with love and patience. His classes rest on Samatvam Yoga Uchyate: equanimity of mind is yoga.",
        },
      ],
    },
    {
      type: "cards",
      title: "Our Values & Philosophy",
      lead: "Yoga is a complete life science, not just exercise. We nurture the growth of body, mind and soul.",
      variant: "image",
      columns: 4,
      items: [
        {
          title: "Authenticity",
          text: "Preserving the teachings found in ancient yoga scripture.",
          image: {
            src: "/gallery/values_img1_1786950093.webp",
            alt: "Students studying yoga philosophy at the ashram",
          },
        },
        {
          title: "Discipline",
          text: "Being sincere and committed to daily practice.",
          image: {
            src: "/gallery/faq_hero_1786968324.webp",
            alt: "A student seated in quiet meditation",
          },
        },
        {
          title: "Compassion & Humility",
          text: "Kindness and non-violence (ahimsa) toward others, and the humility to keep learning.",
          image: {
            src: "/gallery/values_img3_1786950137.webp",
            alt: "A group of students practising yoga together",
          },
        },
        {
          title: "Mindfulness & Service",
          text: "Awareness in thought, action and lifestyle, and selfless service (seva) for society.",
          image: {
            src: "/gallery/values_img4_1786950198.webp",
            alt: "A teacher guiding students through a philosophy session",
          },
        },
      ],
    },
    {
      type: "cards",
      title: "Our Mission & Vision",
      variant: "tile",
      columns: 2,
      items: [
        {
          title: "Our Mission",
          text: "Share authentic Vedic yoga in a nurturing Gurukul-style setting, uphold excellence in yoga education, and give back through charity and seva.",
        },
        {
          title: "Our Vision",
          text: "A global hub of yogic wisdom and a compassionate community rooted in dharma, supporting local children and showing yoga as a whole way of living.",
        },
      ],
    },
    { type: "shared", key: "gurus" },
    { type: "shared", key: "alliance" },
    { type: "shared", key: "blog" },
    { type: "shared", key: "charity" },
    { type: "shared", key: "reach" },
  ],
};

export default page;
