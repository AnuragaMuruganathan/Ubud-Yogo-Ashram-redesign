import type { Page } from "../types";

const cover = {
  src: "/image/1792154977_Copy of Copy of Balinese Hindu.webp",
  alt: "Nyepi, Bali's Day of Silence",
};

const page: Page = {
  slug: "what-is-an-nyepi-day-of-silence-and-why-It-matters",
  meta: {
    title: "What is Nyepi (Day of Silence) and Why It Matters",
    description:
      "Learn what Nyepi, Bali's Day of Silence, means, why it's observed and what visitors need to know about this unique Balinese tradition.",
  },
  kind: "post",
  post: {
    title: "What is a Nyepi (Day of Silence) and Why It Matters",
    date: "Oct 16, 2026",
    excerpt: "What Nyepi, Bali's Day of Silence, means, why it is observed and what visitors need to know.",
    cover,
    category: "Philosophy",
  },
  blocks: [
    {
      type: "hero",
      title: "What is a Nyepi (Day of Silence) and Why It Matters",
      image: cover,
    },
    {
      type: "article",
      sections: [
        {
          paras: [
            "Once a year, an island of more than 4 million people goes almost completely dark. No traffic, no flights, no lights, no music: only silence.",
            "Nyepi, Bali's Day of Silence, may be the only time a whole island chooses to go quiet together, on purpose. That island-wide stillness echoes what we practise at Ubud Yoga Ashram: stillness of the mind.",
          ],
        },
        {
          heading: "What Is Nyepi? Understanding the Basics",
          paras: [
            "Nyepi is the Balinese Hindu New Year. It follows the lunar calendar and falls the day after the dark moon of the ninth month, usually in March.",
            "Unlike noisy New Year celebrations elsewhere, Nyepi is about silence, stillness and introspection, observed across the entire island.",
            "The belief behind it: if the island appears empty and lifeless, wandering evil spirits will pass it by before the new year begins.",
          ],
        },
        {
          heading: "The Six Days of the Balinese New Year",
          paras: ["Nyepi is not a single event but part of six days of ritual:"],
          bullets: [
            "Melasti (3-4 days before): ceremonies at the sea or another body of water purify the temple's sacred objects.",
            "Pengrupukan / Tawur Kesanga (the evening before): loud processions, gamelan music and pounding on pots and pans drive away evil spirits.",
            "Ogoh-ogoh parade (the same evening): villages march huge papier-mâché demon effigies through the streets, then burn them.",
            "Nyepi itself: 24 hours of complete silence, beginning at 6 am.",
            "Ngembak Geni: a day of forgiveness, family visits and reconciliation that opens the new year.",
          ],
        },
        {
          heading: "Nyepi Traditions: The Four Restrictions",
          paras: ["The Catur Brata Penyepian, the four taboos of Nyepi, sit at the heart of the day:"],
          bullets: [
            "Amati Geni: no fire or light, including electricity",
            "Amati Karya: no work",
            "Amati Lelungan: no travel or leaving home",
            "Amati Lelanguan: no entertainment or indulgence",
          ],
        },
        {
          paras: [
            "Together they calm both the outer world and the self, slowing sensory input and daily activity to make room for quiet, fasting and reflection.",
          ],
        },
        {
          heading: "Nyepi Rules for Tourists",
          paras: ["The same rules apply to visitors as to locals, and tourists who ignore them can face consequences. Visitors must:"],
          bullets: [
            "Stay inside their hotel or accommodation for the full 24 hours.",
            "Avoid bright lights and noise, even indoors.",
            "Not travel at all: the international airport closes and no flights come in or out.",
            "Follow the instructions of the pecalang, the traditional village security officers who patrol the streets.",
          ],
        },
        {
          paras: [
            "Tourists can stay on the island but cannot leave their hotels, and only emergency vehicles are allowed on the roads, as CNN reported.",
            "These are cultural and legal expectations, not suggestions. Tourists have recently been detained simply for being outside during restricted hours, so check the dates well ahead if you travel around Nyepi.",
          ],
        },
        {
          heading: "Why Nyepi Is Celebrated: Spiritual and Environmental Reasons",
          paras: [
            "Spiritually, Nyepi is a time to cleanse, humble and reset oneself for the coming year. Research points to a second, measurable benefit: cleaner air.",
            "A 2022 peer-reviewed study published via IOP Publishing measured greenhouse gases and particulates at several Bali sites before, during and after Nyepi.",
            "Air quality improved markedly over the 24 hours, and the drop in pollutant gases and dust was directly linked to the pause in transport and industry.",
            "It adds a modern finding to something Balinese Hindus have practised for centuries: one day of stillness, without noise or entertainment.",
          ],
        },
        {
          heading: "What Does a Silent Day in Bali Feel Like?",
          paras: [
            "With so little planned, the day is hard to describe. Streets usually full of scooters lie empty, almost dreamlike, and the night sky looks clearer.",
            "Businesses, resorts and even hospitals run on minimal, silent staffing. For many visitors who experience it, Nyepi is not a limitation but a strange, calming feeling.",
            "Curious how structured silence can deepen your own practice? Explore our Yoga Teacher Training programs or join a Bali yoga retreat to experience intentional quiet firsthand.",
          ],
        },
      ],
    },
    {
      type: "accordion",
      title: "Frequently Asked Questions",
      items: [
        {
          q: "What does Nyepi mean and when is it celebrated?",
          a: "Nyepi is the Balinese New Year, set by the Saka calendar. It falls the day after the new moon of the ninth Saka month, usually in March, so the date changes each year.",
        },
        {
          q: "Can tourists walk out of their hotel during Nyepi?",
          a: "No. Like locals, tourists must stay inside their hotel all day. Walking outside can lead to trouble with local security officers.",
        },
        {
          q: "Is the Bali airport open during Nyepi?",
          a: "No. Bali's airport closes completely for the whole day, with no flights.",
        },
        {
          q: "Why do Balinese Hindus celebrate a day of silence?",
          a: "To make the island seem empty so evil spirits pass it by on the eve of the new year. It is also a time for fasting, meditation and reflection.",
        },
        {
          q: "What do the days before and after Nyepi look like?",
          a: "The day before is lively, with the Ogoh-ogoh parade of demon figures that are displayed and burned. The day after, Ngembak Geni, centres on forgiveness and family.",
        },
      ],
    },
    { type: "shared", key: "blog" },
  ],
};

export default page;
