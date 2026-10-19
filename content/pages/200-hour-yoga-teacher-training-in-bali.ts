import type { Page } from "../types";

const page: Page = {
  slug: "200-hour-yoga-teacher-training-in-bali",
  meta: {
    title: "200 Hour Yoga Teacher Training in Ubud, Bali | Ubud Yoga Ashram",
    description:
      "Become a certified yoga teacher with our Yoga Alliance-accredited 200-hour training in Ubud, Bali. Learn Hatha, Vinyasa, anatomy, and philosophy from experienced teachers.",
  },
  kind: "course",
  blocks: [
    {
      type: "hero",
      title: "200 Hour Yoga Teacher Training Course in Ubud, Bali",
      subtitle: "Yoga Alliance certified teacher training in the spiritual heart of Bali.",
      image: {
        src: "/gallery/course_yin_thumb_1787210871_5281.webp",
        alt: "Students practising together during the 200-hour yoga teacher training in Ubud",
      },
      collage: [
        { src: "/gallery/gallery_img6_1787394351.webp", alt: "200-hour trainees in an asana class at Ubud Yoga Ashram" },
        { src: "/gallery/course_yin_side3_1787210752_7912.webp", alt: "Yoga practice in the open shala surrounded by Ubud greenery" },
        { src: "/gallery/course_yin_thumb_1787210891_6245.webp", alt: "Teacher guiding a student during the 200-hour course" },
        { src: "/gallery/course_yin_main_1787210649_2796.webp", alt: "Group moment from a 200-hour training batch in Bali" },
      ],
      facts: [
        { label: "Duration", value: "20 days" },
        { label: "Level", value: "Beginner to intermediate" },
        { label: "Certification", value: "Yoga Alliance RYT 200" },
        { label: "Fees", value: "From USD 1,299" },
      ],
    },
    {
      type: "intro",
      title: "Course Overview",
      lines: [
        "A Yoga Alliance (USA) recognised training rooted in traditional practice, beside the sacred Ayung River in Ubud.",
        "Study asana, pranayama, meditation, philosophy and anatomy with experienced teachers, plus sound healing and enriching extra classes.",
        "Choose the pace that suits you:",
      ],
      bullets: [
        "28-day program: the full 200-hour training plus a 50-hour Yin Yoga certification.",
        "22-day program: the full 200-hour curriculum in a well-balanced, intensive format.",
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
            "Open to students worldwide, with no age limit.",
            "Beginners welcome; no prior yoga experience is required.",
            "100-hour graduates can join, having already completed half the curriculum.",
            "You must be fit for daily intensive training; the course is not medical treatment.",
          ],
        },
      ],
    },
    {
      type: "timeline",
      title: "Course Timeline",
      items: [
        { title: "Arrival & Registration", date: "1st of every month, 10:00 – 17:00" },
        { title: "Welcome Ceremony & Course Start", date: "2nd of every month, 09:00 – 11:00" },
        { title: "Evaluation & Feedback", date: "19th of the month, 09:00 – 11:00" },
        { title: "Certification & Departure", date: "20th of the month, 09:00 – 11:00" },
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
                "Building creative, challenging classes with the right voice and words",
                "Asanas in traditional, therapeutic and healing contexts",
                "Contraindications and modifications for diabetes, hypertension, arthritis and more",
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
          name: "Mysore-style Ashtanga",
          intro: "K. Pattabhi Jois's breath-led Primary Series, taught step by step.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Role of drishti in every asana",
                "Synchronising breath with asanas",
                "Applying bandhas in asanas",
                "Transitioning to self-practice",
                "Contraindications of postures",
                "English and Sanskrit names",
                "Correct adjustments during class",
                "How to teach the Ashtanga Primary Series",
              ],
            },
            {
              title: "Ashtanga sequence",
              items: [
                "Ashtanga Surya Namaskar A, B and C",
                "Standing poses – forward bend, side stretch, leg stretch, balance",
                "Strength poses – arms, legs, twists and core",
                "Finishing poses – backbend, inversion, cooling pose",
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
                "Breathing techniques, prana flow and the chakras",
                "Beginner and intermediate practice with meditative postures",
              ],
            },
            {
              title: "Types of pranayama",
              items: [
                "Nadi Shodhana",
                "Surya Bhedi",
                "Chandra Bhedi",
                "Ujjayi",
                "Bhastrika",
                "Bhramari",
                "Sheetali",
                "Sheetkari",
                "Kapalbhati",
              ],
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
              items: [
                "Jnana mudra",
                "Chin mudra",
                "Dhyana mudra",
                "Yoni mudra",
                "Bhairava mudra",
                "Vairagya mudra (dispassion)",
                "Vayu mudra (air)",
                "Pran mudra (prana)",
                "Prithvi mudra (earth)",
                "Surya mudra (sun)",
                "Varun mudra (water)",
                "Agni mudra",
              ],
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
              items: [
                "Mula Bandha",
                "Uddiyana Bandha",
                "Jalandhara Bandha",
                "Maha Bandha",
                "Agnisar (Uddiyana preparation)",
                "Bahir Kumbhaka (external retention)",
                "Antar Kumbhaka (internal retention)",
              ],
            },
          ],
        },
        {
          name: "Shatkarma (Yogic Cleansing)",
          intro: "Six classical cleansing practices for body, mind and spirit.",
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
              items: ["Jal Neti Kriya", "Sutra Neti Kriya", "Netra Neti Kriya", "Kapalbhati Kriya", "Kunjal Kriya"],
            },
          ],
        },
        {
          name: "Meditation",
          intro: "Asana, pranayama and pratyahara prepare the mind for true meditation.",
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
                "Chakra meditation",
                "Guided meditation",
                "Mindfulness meditation",
                "Breath awareness meditation",
                "Loving-kindness meditation",
                "Inner silence meditation",
                "Progressive muscle relaxation",
                "Emotional awareness meditation",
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
          name: "Mantra",
          intro: "Chanting that aligns mind, body and spirit and supports inner healing.",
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
                "Ganesh Mantra",
                "Gayatri Mantra",
                "Shanti Mantra",
                "Mahamrityunjaya Mantra",
                "Guru Brahma Mantra",
                "Dhyana Mulam Mantra",
                "Om Purnamadah",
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
          intro: "The roots of yoga, from the Bhagavad Gita to the Yoga Sutras of Patanjali.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Yoga philosophy (Yog Darshan) and its evolution",
                "Introduction to the Patanjali Yoga Sutras",
                "Nadis: Ida, Pingala and Sushumna",
                "Introduction to the Hatha Yoga Pradipika",
                "The Eight Limbs of Ashtanga Yoga",
                "Pancha Vayus and Panchakoshas",
                "Sattva, Rajas and Tamas (the Trigunas)",
                "The four Padas of the Yoga Sutras",
                "Inspiring life stories of yogis",
                "The chakras, energy centres of the body, and Kundalini",
                "Introduction to the Vedas",
              ],
            },
          ],
        },
        {
          name: "Kundalini Philosophy",
          intro: "An introduction to awakening the coiled energy at the base of the spine.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Definition, principles, aims and evolution of Kundalini Yoga",
                "Recognising energy blocks and harmonising the subtle body",
                "Meditative practices for each chakra and spiritual awakening",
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
          name: "Ayurveda Workshop",
          intro: "India's science of holistic healing, balancing Vata, Pitta and Kapha.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Introduction to and definition of Ayurveda",
                "Dinacharya – the Ayurvedic daily routine",
                "The tridoshas – Vata, Pitta and Kapha",
                "Basti – Kati, Greeva, Uro, Janu and Nabhi",
                "The concept of Abhyanga",
                "Introduction to Marma therapy",
                "Classifying and identifying Marma points",
                "Marma points of the upper and lower limbs",
              ],
            },
            {
              title: "Applied Ayurveda",
              items: [
                "Ayurvedic detox teas: liver detox, Tulsi and herbal infusions",
                "Natural Ayurvedic face and hair masks",
                "Ayurvedic gardening and medicinal plants",
                "Basics of Basti therapy",
                "Traditional Ayurvedic cleansing methods",
                "Abhyanga self-massage with Ayurvedic oils",
              ],
            },
            {
              title: "Ayurveda Marma therapy",
              items: [
                "The 72 Marma points and how they store emotional memories",
                "Stimulating Marma points to release blocked emotions",
                "How Marma therapy improves prana flow and healing",
                "Key points and precautions",
                "Effects of emotional healing on body, mind and spirit",
                "Paths to physical, mental and spiritual wellness",
              ],
            },
          ],
        },
        {
          name: "Functional Anatomy",
          intro: "The anatomy you need to guide students safely and effectively.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Foundations: bones, joints, movement terms and injury prevention",
                "Spine, core, pelvis, diaphragm and the breath–nervous system link",
                "Upper and lower body alignment, from shoulders to feet",
                "Biomechanics of bends, twists, balance and fascia",
                "Bandhas, parasympathetic activation and safe alignment for every body",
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
                "Alignment in standing, seated, bending, twisting and inverted postures",
                "Common mistakes, precautions, benefits and modifications",
              ],
            },
          ],
        },
        {
          name: "Teaching Methodology & Practice",
          intro: "Teaching is an art; this module builds the skills behind it.",
          groups: [
            {
              title: "What you'll learn",
              items: [
                "Traditional teaching methods with a modern, holistic outlook",
                "Crafting engaging classes with connection and empathy",
                "Efficient class management",
                "Safety and effectiveness",
                "Preparing mentally and emotionally before teaching",
                "Keeping a positive attitude during and after class",
                "Step-by-step class structures",
                "Adjustments with and without props",
                "Developing a yogic personality",
              ],
            },
            {
              title: "Teaching practice",
              items: ["Every student teaches the batch under a teacher's guidance"],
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
            { title: "Active group sessions", items: ["Bollywood dance session", "Body movement session"] },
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
        { time: "10:00 – 11:00", activity: "Yoga Philosophy / Ayurveda" },
        { time: "11:00 – 12:00", activity: "Alignment & Adjustment / Teaching Practice" },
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
      duration: "20 days",
      dates: [
        { range: "01 Jan – 20 Jan 2027", status: "Available" },
        { range: "01 Feb – 20 Feb 2027", status: "Available" },
        { range: "01 Mar – 20 Mar 2027", status: "Available" },
        { range: "01 Apr – 20 Apr 2027", status: "Available" },
        { range: "01 May – 20 May 2027", status: "Available" },
        { range: "01 Jun – 20 Jun 2027", status: "Available" },
        { range: "01 Jul – 20 Jul 2027", status: "Available" },
        { range: "01 Aug – 20 Aug 2027", status: "Available" },
        { range: "01 Sep – 20 Sep 2027", status: "Available" },
        { range: "01 Oct – 20 Oct 2027", status: "Available" },
        { range: "01 Nov – 20 Nov 2027", status: "Available" },
        { range: "01 Dec – 20 Dec 2027", status: "Available" },
      ],
      fees: [
        { label: "Private room", price: "USD 2,299" },
        { label: "Twin sharing room (two people)", price: "USD 1,699" },
        { label: "Quad sharing room (four women only)", price: "USD 1,399" },
        { label: "Six sharing room (six women only)", price: "USD 1,299" },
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
        "Pass the final evaluation to receive your 200-hour YTTC certificate, recognised by Yoga Alliance (USA).",
        "Graduates can register with Yoga Alliance as an RYT 200 and teach worldwide.",
      ],
      bullets: [
        "Teaching practice (asana and pranayama)",
        "Discipline, behaviour and attendance",
        "Written or practical exam (optional)",
      ],
      images: [
        { src: "/gallery/course_200hr_cert_1_1787395915_8635.webp", alt: "Ubud Yoga Ashram 200-hour yoga teacher training certificate" },
        { src: "/gallery/course_yin_cert_1_1787213758_1169.webp", alt: "200-hour certificate of completion" },
        { src: "/gallery/course_200hr_cert_3_1787395915_2616.webp", alt: "Yoga Alliance 200-hour certificate" },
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
          q: "Can a beginner enroll in the 200-hour YTTC?",
          a: "Yes. Beginners and experienced practitioners are welcome, and 100-hour graduates may also apply. Prior yoga knowledge helps but isn't essential.",
        },
        { q: "Will I be eligible to teach yoga after this course?", a: "Yes. After completing the 200-hour training you are qualified to teach yoga worldwide." },
        {
          q: "How can I prepare for the course?",
          a: "Read up on basic yoga theory and try a few yoga poses before you arrive.",
        },
        {
          q: "Do I need to bring a yoga mat or other equipment?",
          a: "No. The ashram provides everything you need, though you're welcome to bring your own mat.",
        },
        {
          q: "What kind of visa do I need?",
          a: "A Tourist Visa or e-Visa, available through Indonesia's official immigration website.",
        },
        {
          q: "Is there an age limit?",
          a: "No. You simply need good physical health and mental readiness for a demanding training.",
        },
        {
          q: "How and when can I pay the remaining amount?",
          a: "Pay the balance when you arrive at the ashram, using any of these methods:",
          list: ["Cash: IDR, USD, GBP or EUR", "Bank transfer: Wise or PayPal (fees apply)", "Credit card: 5.5% transaction fee"],
        },
        {
          q: "Can I enroll with injuries or health issues?",
          a: "Yes, but we strongly recommend joining only when you are fully fit to practise.",
        },
        {
          q: "Will the course cure pain or psychological conditions?",
          a: "No. The course is not a medical treatment, so please consult your doctor before enrolling.",
        },
        {
          q: "What if I have a medical emergency during the course?",
          a: "First-aid kits and basic medicines are on campus. For serious cases we'll take you to a nearby doctor or hospital.",
        },
        { q: "Is Ubud safe for international and solo travellers?", a: "Yes. Ubud is very safe and one of the most tourist-friendly areas in Bali." },
        {
          q: "What is the food and drinking water like?",
          a: "We serve wholesome Sattvic meals and purified drinking water, with high standards of nutrition and hygiene.",
        },
        {
          q: "Is laundry available?",
          a: "Yes. Washing machines on campus are free to use, and we can arrange outside laundry if needed.",
        },
        {
          q: "Can I stay at the ashram before or after the course?",
          a: "Yes, with advance notice and a nightly fee; meals aren't included. We can also arrange a nearby hotel or homestay.",
        },
      ],
    },
    { type: "shared", key: "teachers" },
    { type: "shared", key: "reviews" },
    { type: "shared", key: "reach" },
  ],
};

export default page;
