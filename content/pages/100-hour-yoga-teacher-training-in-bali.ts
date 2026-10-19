import type { Page } from "../types";

const page: Page = {
  slug: "100-hour-yoga-teacher-training-in-bali",
  meta: {
    title: "100 Hour Yoga Teacher Training in Ubud, Bali | Ubud Yoga Ashram",
    // The live page has no meta description; this one is written from the page's own content.
    description:
      "Begin your yoga journey with a Yoga Alliance-accredited 100-hour foundation training in Ubud, Bali, covering asana, pranayama, philosophy, anatomy and meditation.",
  },
  kind: "course",
  blocks: [
    {
      type: "hero",
      title: "100 Hour Yoga Teacher Training Course in Ubud, Bali",
      subtitle: "A foundation in authentic yoga, set among Ubud's rice paddies and sacred rivers.",
      image: {
        src: "/gallery/facilities_hero_1786957034.webp",
        alt: "Students on their mats during the 100-hour yoga teacher training in Ubud",
      },
      collage: [
        { src: "/gallery/course_100hr_side1_1786968700_4596.webp", alt: "100-hour trainees practising asana at Ubud Yoga Ashram" },
        { src: "/gallery/course_100hr_side2_1786971769_2292.webp", alt: "Yoga class in the shala during the 100-hour course" },
        { src: "/gallery/course_100hr_side3_1786971769_6738.webp", alt: "Teacher guiding students through a posture in Bali" },
        { src: "/gallery/course_100hr_side4_1786971822_3202.webp", alt: "Group of 100-hour students at the ashram in Ubud" },
      ],
      facts: [
        { label: "Duration", value: "10 days" },
        { label: "Level", value: "Beginner" },
        { label: "Certification", value: "Yoga Alliance accredited" },
        { label: "Fees", value: "From USD 999" },
      ],
    },
    {
      type: "intro",
      title: "Course Overview",
      lines: [
        "A Yoga Alliance accredited foundation course for beginners, rooted in the teachings of ancient yogis.",
        "Learn asana, philosophy, pranayama, anatomy, meditation and Sanskrit in the calm of Ubud's jungle and rivers.",
      ],
      bullets: [
        "10-day residential course, starting every month",
        "Covers the first half of the 200-hour curriculum",
        "Makes completing the full 200-hour certification later much easier",
        "A foundation course; it does not certify you as a yoga teacher on its own",
      ],
    },
    {
      type: "lists",
      title: "Who Can Join",
      lists: [
        {
          title: "Eligibility",
          tone: "neutral",
          items: [
            "Open to everyone, regardless of age or country.",
            "Ideal for beginners; no previous yoga experience is needed.",
            "Aspiring teachers who want confidence before the 200-hour course.",
          ],
        },
      ],
    },
    {
      type: "timeline",
      title: "Course Timeline",
      items: [
        { title: "Arrival & Registration", date: "1st of every month, 11:00 – 17:00" },
        { title: "Opening Ceremony & Course Start", date: "2nd of every month, 09:00 – 11:00" },
        { title: "Evaluation", date: "9th of the month, 09:00 – 11:00" },
        { title: "Certification & Departure", date: "10th of every month, 09:00 – 11:00" },
      ],
    },
    {
      type: "syllabus",
      title: "Curriculum",
      modules: [
        {
          name: "Hatha Yoga",
          intro: "An ancient branch of yoga, taught through traditional practice that refines awareness.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Asana variations and modifications for different flexibility levels",
                "English and Sanskrit names of the asanas",
                "Correct alignment and hands-on adjustments for all levels",
                "Using props: belt, bolster, pillow, wall and block",
              ],
            },
            {
              title: "Hatha sequence",
              items: [
                "Surya & Chandra Namaskar – sun and moon salutations",
                "Pawanmuktasana series – joint mobility",
                "Standing, sitting & kneeling asanas – strength, stability, flexibility",
                "Prone & supine asanas – back strength, spinal release, core work",
                "Forward, backward & twisting asanas – spinal flexibility and detox",
                "Balancing & inverted asanas – stability, concentration, circulation",
                "Counter poses – alignment and safety",
              ],
            },
          ],
        },
        {
          name: "Mysore-style Ashtanga Yoga",
          intro: "The Primary Series step by step, building strength, discipline and confidence.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Role of drishti in every asana",
                "Synchronising breath with asanas",
                "Transitioning to self-practice",
                "Contraindications of postures",
                "English and Sanskrit names",
                "Correct adjustments during class",
              ],
            },
            {
              title: "Ashtanga sequence",
              items: [
                "Ashtanga Surya Namaskar A and B",
                "Standing poses – forward bend, side stretch, leg stretch, balance",
                "Strength poses – arms, legs, twists and core",
              ],
            },
          ],
        },
        {
          name: "Vinyasa Flow",
          intro: "Moving sequences linked to a deep, steady inhale and exhale.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "How Vinyasa eases stress, anxiety and depression",
                "More energy and better cardiovascular conditioning",
                "How flowing practice burns calories faster",
                "Combining proper breathing with the flow",
              ],
            },
            {
              title: "Vinyasa sequence",
              items: [
                "Vinyasa Surya Namaskar – classical A & B flow",
                "Standing flow – forward bends, lateral stretch, hip openers, balance",
                "Strength flow – core activation, dynamic twists, arm and leg transitions",
                "Closing sequence – gentle backbends, inversions, cooling and restorative asanas",
              ],
            },
          ],
        },
        {
          name: "Pranayama",
          intro: "Rhythmic breathing to purify the body, calm the mind and sharpen focus.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Introduction, importance and benefits of pranayama",
                "Preparing for practice and sitting postures",
                "Nostril activation for effective practice",
                "Functions, levels and balancing of pranas; breath retention",
              ],
            },
            {
              title: "Types of pranayama",
              items: ["Nadi Shodhana", "Surya Bhedi", "Chandra Bhedi", "Ujjayi", "Bhastrika"],
            },
          ],
        },
        {
          name: "Mudras",
          intro: "Sacred hand gestures that channel and distribute prana through the body.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "The secret of mudras",
                "Where the elements sit in your hands",
                "The importance and benefits of mudras",
              ],
            },
            {
              title: "Mudras practised",
              items: ["Jnana mudra", "Chin mudra", "Dhyana mudra", "Yoni mudra", "Bhairava mudra"],
            },
          ],
        },
        {
          name: "Bandhas",
          intro: "Energy locks that hold prana in the body and support Kundalini awakening.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Meaning and importance of bandhas",
                "How pranas drain and how to retain them",
                "The chakras and the role of bandhas",
                "Benefits and precautions",
              ],
            },
            {
              title: "Practices (beginner and intermediate)",
              items: ["Mula Bandha", "Uddiyana Bandha", "Jalandhara Bandha"],
            },
          ],
        },
        {
          name: "Shatkarma (Yogic Cleansing)",
          intro: "Classical cleansing practices for body, mind and spirit.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "What Shatkarma is, with its benefits and precautions",
                "Who should practise it and who should avoid it",
                "Preparation and post-practice guidelines",
              ],
            },
            {
              title: "Shatkarma practices",
              items: ["Jal Neti Kriya", "Sutra Neti Kriya", "Netra Neti Kriya", "Kapalbhati Kriya"],
            },
          ],
        },
        {
          name: "Meditation",
          intro: "Traditional techniques to calm the mind, sharpen focus and deepen self-awareness.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Introduction to Dharana, Dhyana and Samadhi",
                "History and philosophy of meditation",
                "Preparation, aim and objective of meditation",
                "What meditation is and what it is not",
                "Meditation traditions",
                "Sitting posture and diaphragmatic breathing",
                "Correct breathing during meditation",
                "Meditation practice",
              ],
            },
            {
              title: "Meditation practices",
              items: [
                "Om meditation",
                "Japa / Ajapa meditation",
                "Mantra meditation",
                "Trataka meditation",
                "Guided meditation",
                "Breath awareness meditation",
              ],
            },
          ],
        },
        {
          name: "Yoga Nidra – Psychic Sleep",
          intro: "Sleeping in awareness, moving from the conscious to the superconscious state.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Meaning, purpose and Tantric origins of Yoga Nidra",
                "Schools, traditions, lifestyle guidelines and practitioner rules",
                "Benefits and precautions",
                "How Yoga Nidra differs from meditation",
                "The Yoga Nidra experience and its healing applications",
                "Three bodies, four states of consciousness and the stages of Nidra",
              ],
            },
          ],
        },
        {
          name: "Mantra Chanting",
          intro: "Chanting that brings clarity, inner peace and a grounded connection to yourself.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "What a mantra is, its meaning and personal mantra initiation",
                "Healing the body with mantras",
                "Using a mala in mantra recitation",
                "How mantra supports your daily life",
              ],
            },
            {
              title: "Mantras chanted",
              items: [
                "Gayatri Mantra",
                "Shanti Mantra",
                "Guru Brahma Mantra",
                "Krishna Mantra",
                "Shiva Mantra",
                "Narayana Mantra",
                "Ram Mantra",
              ],
            },
          ],
        },
        {
          name: "Yoga History & Philosophy",
          intro: "The true roots of yoga, and how to apply its wisdom in everyday life.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Yoga philosophy (Yog Darshan) and its evolution",
                "Introduction to the Patanjali Yoga Sutras",
                "Nadis: Ida, Pingala and Sushumna",
                "Introduction to the Hatha Yoga Pradipika",
                "The Eight Limbs of Ashtanga Yoga",
                "Introduction to the Vedas",
              ],
            },
          ],
        },
        {
          name: "Yogic Lifestyle",
          intro: "Yoga as a complete way of living for mind, body and soul.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "What a yogic lifestyle is, who a yogi is, and why it matters",
                "The yogic diet, including vegetarian and vegan eating",
                "Daily routines, sleep cycles and preparing for restful sleep",
                "Living with awareness through the Yamas and Niyamas",
              ],
            },
          ],
        },
        {
          name: "Anatomy & Physiology",
          intro: "The anatomy you need for a safe, effective and personalised practice.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Anatomy foundations and movement basics",
                "Spine, core and breathing anatomy",
                "Upper and lower body anatomy",
              ],
            },
          ],
        },
        {
          name: "Alignment & Adjustment",
          intro: "Iyengar-based alignment for your own practice and for your students.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Why aligning your own body matters in asana",
                "Alignment and precision in asana practice",
                "Blocks, straps and blankets for correct alignment, Iyengar style",
                "Common mistakes, precautions, benefits and modifications",
              ],
            },
          ],
        },
        {
          name: "Certificate",
          intro: "Your certificate is awarded at the end of the course based on:",
          groups: [
            {
              title: "Assessed on",
              items: ["Attendance and performance throughout the course", "Conduct"],
            },
          ],
        },
        {
          name: "Complimentary Sessions",
          intro: "Choose one free one-to-one session; one group session from each set runs per batch.",
          groups: [
            {
              title: "One-to-one (choose one)",
              items: ["Emotional healing consultancy & massage", "Ayurveda consultancy & massage", "Sound healing session"],
            },
            { title: "Group workshops", items: ["Enriching add-on workshops", "Ayurveda workshop"] },
            { title: "Healing group session", items: ["Sound healing", "Emotional healing", "Chakra healing"] },
            { title: "Group session by the river", items: ["Acro yoga", "Pranayama", "Meditation"] },
            { title: "Active group session", items: ["Bollywood dance session", "Body movement session"] },
            { title: "Group art activities", items: ["Mehendi (Indian tattoo)", "Floral Rangoli", "Mandala art"] },
          ],
        },
      ],
    },
    {
      type: "schedule",
      title: "Daily Schedule",
      rows: [
        { time: "05:30", activity: "Wake up" },
        { time: "06:00 – 07:30", activity: "Mysore-style Ashtanga Yoga" },
        { time: "07:30 – 09:00", activity: "Pranayama / Kriya / Mudra / Bandha / Mantra" },
        { time: "09:00 – 10:00", activity: "Breakfast" },
        { time: "10:00 – 11:00", activity: "Yoga Philosophy" },
        { time: "11:00 – 12:30", activity: "Alignment & Adjustment" },
        { time: "12:30 – 13:30", activity: "Lunch" },
        { time: "13:30 – 14:30", activity: "Rest" },
        { time: "14:30 – 15:30", activity: "Functional Anatomy" },
        { time: "15:30 – 16:00", activity: "Tea break" },
        { time: "16:00 – 17:30", activity: "Traditional Hatha Yoga" },
        { time: "17:45 – 18:45", activity: "Traditional & Dynamic Meditation" },
        { time: "18:45 – 19:00", activity: "Yoga Nidra" },
        { time: "19:15 – 20:15", activity: "Dinner" },
        { time: "22:00", activity: "Lights out" },
      ],
    },
    {
      type: "dates",
      title: "Dates & Fees",
      duration: "10 days",
      dates: [
        { range: "01 Jan – 10 Jan 2027", status: "Available" },
        { range: "01 Feb – 10 Feb 2027", status: "Available" },
        { range: "01 Mar – 10 Mar 2027", status: "Available" },
        { range: "01 Apr – 10 Apr 2027", status: "Available" },
        { range: "01 May – 10 May 2027", status: "Available" },
        { range: "01 Jun – 10 Jun 2027", status: "Available" },
        { range: "01 Jul – 10 Jul 2027", status: "Available" },
        { range: "01 Aug – 10 Aug 2027", status: "Available" },
        { range: "01 Sep – 10 Sep 2027", status: "Available" },
        { range: "01 Oct – 10 Oct 2027", status: "Available" },
        { range: "01 Nov – 10 Nov 2027", status: "Available" },
        { range: "01 Dec – 10 Dec 2027", status: "Available" },
      ],
      fees: [
        { label: "Private room", price: "USD 1,299" },
        { label: "Shared room", price: "USD 999" },
      ],
      note: "Fees shown are for international students.",
    },
    {
      type: "lists",
      title: "What's Included",
      lists: [
        {
          title: "Inclusions",
          tone: "positive",
          items: [
            "Free shuttle from Ngurah Rai (Denpasar) Airport to the ashram",
            "Stationery and course manual",
            "Yoga cleansing kit",
            "Daily essentials: Wi-Fi, hot and cold water, and more",
            "Yoga mats, tools and props",
            "Guided excursions and local outings",
            "Refined rooms with en-suite bathroom",
            "Certificate",
            "Freshly prepared vegetarian Sattvic meals",
            "Sundays reserved for rest",
          ],
        },
        {
          title: "Exclusions",
          tone: "negative",
          items: [
            "Doctor on call",
            "AC / fan electricity charges (USD 150 / USD 80)",
            "Ayurvedic Panchakarma treatments",
            "Visa, flights and private transfers",
            "Rooms before or after the course (per night, food not included)",
          ],
        },
        {
          title: "Things to bring",
          tone: "neutral",
          items: [
            "White clothes for the opening and closing ceremonies",
            "Comfortable, practice-friendly yoga wear",
            "Weather-ready clothing",
            "Personal care essentials (toiletries and towel)",
            "Medicines: prescriptions, cold and flu, allergy and eye care",
          ],
        },
      ],
    },
    {
      type: "cards",
      title: "Complimentary Sessions",
      lead: "Extra wellness experiences that enrich your training.",
      variant: "tile",
      items: [
        { title: "Cultural Immersion Tour", text: "Guided visits to sacred temples, traditional villages and rice paddies around Ubud." },
        { title: "Healing Session", text: "One sound, emotional or chakra healing session of your choice." },
        { title: "Restorative Yoga Therapy", text: "Prop-supported practice that releases deep tension in body and mind." },
        { title: "Acro Yoga Session", text: "A fun partner practice built on balance and playful shapes." },
        { title: "Balinese Healing & Spa", text: "Traditional Balinese herbal medicine and massage rooted in local wellness." },
      ],
    },
    {
      type: "certification",
      title: "Certification",
      lines: [
        "Pass the course evaluation to receive your 100-hour Yoga Teacher Training certificate.",
        "It marks a solid foundation in yoga theory and practice, ready for the 200-hour course.",
      ],
      bullets: [
        "Understanding of the principles taught",
        "Attendance, punctuality and performance",
        "Respectful conduct and following ashram rules",
      ],
      images: [
        { src: "/gallery/course_100hr_cert_1_1787394894_6564.webp", alt: "Ubud Yoga Ashram 100-hour yoga teacher training certificate" },
        { src: "/gallery/course_100hr_cert_2_1786972830_6652.webp", alt: "100-hour certificate of completion" },
        { src: "/gallery/course_100hr_cert_3_1787394894_3723.webp", alt: "Yoga Alliance 100-hour certificate" },
      ],
    },
    {
      type: "accordion",
      title: "Travel Guide",
      items: [
        { q: "Visa", a: "Apply online for an Indonesian e-Visa or get a Visa on Arrival. Print it and carry it with your passport." },
        {
          q: "How do I reach Ubud Yoga Ashram?",
          a: "Fly into Ngurah Rai Airport (Denpasar), 1.5–2 hours from Ubud. Take an airport taxi or pre-book a private transfer with us.",
        },
        { q: "Paid cab service", a: "We offer fairly priced taxis for airport pickups at Ngurah Rai and trips around Ubud." },
        { q: "Complimentary shuttle", a: "A free shuttle runs from Ngurah Rai Airport at set times on your arrival date." },
        { q: "Weather", a: "April to October is dry and sunny. November to March brings frequent rain, so pack rain gear." },
        { q: "Nearby stores", a: "Groceries, yoga gear, pharmacies and everyday essentials are all close to the ashram." },
        { q: "Currency exchange", a: "Currency exchange kiosks and bank ATMs are easy to find around Ubud." },
        { q: "Electricity plugs", a: "Indonesia uses Type C and Type F plugs at 230 V. Bring a universal adapter." },
        { q: "Local SIM cards", a: "Buy a SIM at the airport or in Ubud with your passport. We can also arrange one at the ashram." },
      ],
    },
    {
      type: "accordion",
      title: "Questions You May Have",
      items: [
        {
          q: "Why take the 100-hour yoga teacher training?",
          a: "It teaches the basics of yoga and their value for your future path. Becoming a certified instructor requires further training.",
        },
        {
          q: "What are the eligibility criteria?",
          a: "There are virtually no entry requirements beyond a sincere love of yoga.",
        },
        {
          q: "Is this a residential course in Ubud?",
          a: "Yes. Ubud Yoga Ashram runs the 100-hour course as a residential training in Ubud.",
        },
        {
          q: "What extra benefits does the program include?",
          a: "Healing therapies, cultural tours of Ubud and special yoga classes, alongside the main training.",
        },
        {
          q: "Is the 100-hour certificate recognised?",
          a: "Yes. The program is certified by Yoga Alliance, so the certificate is recognised worldwide.",
        },
      ],
    },
    { type: "shared", key: "teachers" },
    { type: "shared", key: "reviews" },
    { type: "shared", key: "reach" },
  ],
};

export default page;
