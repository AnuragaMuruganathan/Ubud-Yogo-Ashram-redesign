import type { Img } from "./types";

export const ribbon: Img[] = [
  { src: "/gallery/course_bg_1786942736.webp", alt: "Yoga overlooking Bali's rice fields" },
  { src: "/gallery/113of91_1783927245.webp", alt: "Students in the yoga shala" },
  { src: "/gallery/course_bg_1786942612.webp", alt: "Outdoor group yoga in Bali" },
  { src: "/gallery/DSC04866_1783927198.webp", alt: "Teacher guiding an asana" },
  { src: "/gallery/course_bg_1786942468.webp", alt: "Meditation in nature" },
  { src: "/gallery/DSC01404_1783927187.webp", alt: "Group practice at the ashram" },
  { src: "/gallery/DSC03581_1783927169.webp", alt: "Students at Ubud Yoga Ashram" },
  { src: "/gallery/130of42_1783927156.webp", alt: "Yoga teacher training class" },
  { src: "/gallery/DSC09574_1783927142.webp", alt: "Ashram community in Ubud" },
];

export const about = {
  title: "The Best Yoga Teacher Training School in Bali",
  lines: [
    "Yoga Alliance (USA) accredited 100, 200, 300 and 500 hour trainings, rooted in the ancient Himalayan tradition.",
    "Small batches, customised guidance and a nurturing tropical ashram among Ubud's rice fields and jungle.",
  ],
  points: ["Beginners welcome", "15–20 students per batch", "Hatha · Ashtanga · Vinyasa", "Global yogi network"],
  image: { src: "/gallery/values_img3_1786950137.webp", alt: "Group yoga class in the ashram garden" },
  stats: [
    { value: "800+", label: "Student reviews" },
    { value: "4.9", label: "Average rating" },
    { value: "10%", label: "Revenue to charity" },
  ],
};

export type CourseCard = {
  hours: string;
  title: string;
  href: string;
  image: string;
  badge: string;
  duration: string;
  level: string;
  certification: string;
  fee: string;
  popular?: boolean;
};

export const courses: CourseCard[] = [
  {
    hours: "100",
    title: "100 Hour Yoga TTC",
    href: "/100-hour-yoga-teacher-training-in-bali",
    image: "/gallery/course_bg_1786942468.webp",
    badge: "/gallery/badge_1783506039.webp",
    duration: "10 Days",
    level: "Beginner",
    certification: "RYT-100 Yoga Alliance",
    fee: "USD 999",
  },
  {
    hours: "200",
    title: "200 Hour Yoga TTC",
    href: "/200-hour-yoga-teacher-training-in-bali",
    image: "/gallery/course_bg_1786942612.webp",
    badge: "/gallery/badge_1778844916.webp",
    duration: "20 Days",
    level: "Beginner to Intermediate",
    certification: "RYT-200 Yoga Alliance",
    fee: "USD 1,299",
    popular: true,
  },
  {
    hours: "300",
    title: "300 Hour Yoga TTC",
    href: "/300-hour-yoga-teacher-training-in-bali",
    image: "/gallery/course_bg_1783927801.webp",
    badge: "/gallery/badge_1778845599.webp",
    duration: "26 Days",
    level: "Advanced",
    certification: "RYT-300 Yoga Alliance",
    fee: "USD 1,499",
  },
  {
    hours: "500",
    title: "500 Hour Yoga TTC",
    href: "/500-hour-yoga-teacher-training-in-bali",
    image: "/gallery/course_bg_1786942736.webp",
    badge: "/gallery/badge_1778845934.webp",
    duration: "56 Days",
    level: "Beginner to Advanced",
    certification: "RYT-500 Yoga Alliance",
    fee: "USD 2,499",
  },
];

export const benefits = [
  { title: "Life Changing", text: "Transform your body, mind & soul." },
  { title: "Spiritual Growth", text: "Deepen your practice and awareness." },
  { title: "Global Community", text: "Connect with like-minded people worldwide." },
  { title: "Pure Environment", text: "Learn in the serene lap of nature." },
];

export const shortCourses = [
  {
    title: "Sound Healing",
    text: "Deep energy healing with singing bowls, gongs and chimes beneath the Balinese sky.",
    href: "/sound-healing-course-in-bali",
    image: "/gallery/course_bg_1783927893.webp",
    badge: "/gallery/badge_1778846404.webp",
  },
  {
    title: "Prenatal Yoga",
    text: "Gentle, safe practices for every stage of pregnancy.",
    href: "/prenatal-postnatal-yoga-teacher-training-in-bali",
    image: "/gallery/DSC09574_1783927142.webp",
    badge: "/gallery/badge_1782474885.webp",
  },
  {
    title: "Yin Yoga",
    text: "Stillness and reconnection amid the rhythm of island life.",
    href: "/yin-yoga-teacher-training-in-bali",
    image: "/gallery/DSC04866_1783927198.webp",
    badge: "/gallery/badge_1778846404.webp",
  },
  {
    title: "Aerial Yoga",
    text: "Seven days of playful, strengthening practice in the air.",
    href: "/aerial-yoga-teacher-training-in-bali",
    image: "/gallery/room3_1787394541.webp",
    badge: "/gallery/badge_1778846404.webp",
  },
  {
    title: "Ayurveda",
    text: "The ancient science of balance for body, mind and spirit.",
    href: "/ayurveda-course-in-bali",
    image: "/gallery/course_bg_1783580607.webp",
    badge: "/gallery/badge_1778846404.webp",
  },
];

export const shloka = {
  text: "आसनं प्राणसंयोगं, ध्यानं योगविदां मतम्। गुरुकुले समाश्रित्य, साधकः सिद्धिमाप्नुयात्॥",
  translation:
    "Asana, breath and meditation are the essence of yoga; in the guidance of a gurukula, the practitioner attains mastery.",
};

export const certificates: Img[] = [
  { src: "/gallery/cert_1787394201_yoga_alliance_cert1.webp", alt: "Yoga Alliance RYS 200 certificate" },
  { src: "/gallery/cert_1787394201_yoga_alliance_cert2.webp", alt: "Yoga Alliance RYS 300 certificate" },
  { src: "/gallery/cert_1787394201_yoga_alliance_cert3.webp", alt: "Yoga Alliance YACEP certificate" },
];

export const gurus = {
  title: "The 5000 Year Old Yoga Tradition, Carried from the Himalayas to Bali",
  items: [
    { name: "Agastya Muni", image: "/img/guru1.webp", text: "Ancient sage who spread Vedic knowledge and yoga across South and Southeast Asia." },
    { name: "Patanjali", image: "/img/guru2.webp", text: "Systemised yoga in the Yoga Sutras — the path of discipline and self-realisation." },
    { name: "Siddha Bhogar", image: "/img/guru3.webp", text: "Siddha master of yogic and healing wisdom passed down from Agastya Muni." },
    { name: "Mahavatar Babaji", image: "/img/guru4.webp", text: "The immortal Himalayan yogi who revived Kriya Yoga." },
    { name: "Paramahansa Yogananda", image: "/img/Paramahansa Yogananda.webp", text: "Brought Kriya Yoga to the West and inspired millions." },
    { name: "Swami Veda Bharati", image: "/img/guru6.webp", text: "Shared deep meditation and Himalayan wisdom around the world." },
    { name: "Swami Rama", image: "/img/guru7.webp", text: "Brought ancient yogic science to the modern world with clarity and compassion." },
    { name: "Bengali Baba", image: "/img/guru8.webp", text: "Revered Himalayan yogi and spiritual teacher of Swami Rama." },
  ],
};

export const teachers = [
  { name: "Yogi Arvind Ji", image: "/Teacher-img/arvind-new.webp", years: "10+" },
  { name: "Guru Sanjeev Ji", image: "/Teacher-img/sanjeev-new.webp", years: "20+" },
  { name: "Guru Keshav Dev Ji", image: "/Teacher-img/keshav-ji.webp", years: "20+" },
  { name: "Guru Upendra Ji", image: "/Teacher-img/upendra-new.webp", years: "20+" },
  { name: "Guru Naveen Ji", image: "/Teacher-img/naveen-new.webp", years: "5+" },
  { name: "Guru Ritesh Ji", image: "/Teacher-img/ritesh-new.webp", years: "8+" },
  { name: "Guru Gagandeep Ji", image: "/Teacher-img/gagan-new.webp", years: "5+" },
];

export const googleReviews = [
  { name: "Audes", stars: 5, text: "One of the most beautiful experiences of my life. Teachers shared their knowledge with passion and the place felt like home from day one." },
  { name: "Divya", stars: 5, text: "Completed my 200 hour TTC here. A traditional ashram away from the city, knowledgeable teachers and wonderful like-minded people." },
  { name: "Tushar Kumar", stars: 5, text: "Life-changing. Well-structured classes, a beautiful location and a real emphasis on philosophy and anatomy. I feel ready to teach." },
  { name: "Guddan Rani", stars: 5, text: "One of the best decisions I've made. Exceptional teachers, delicious hot food and a serene garden where we spent so much time." },
  { name: "Sunny Rajput", stars: 5, text: "Exactly what I needed — peaceful, great teachers, yummy food and the perfect mix of yoga, meditation and rest." },
  { name: "Rahul Anu Negi", stars: 5, text: "Money well spent. A transformative 200 hour training with structured classes and a staff that was always there to help." },
  { name: "Jyoti Jangid", stars: 4, text: "An experience I'll never forget. Supportive teachers, comfortable rooms and an amazing curriculum — especially Ayurveda and Yin." },
];

export const rating = {
  score: "4.9",
  total: "800+",
  line: "Hundreds of confident yoga instructors trained in Bali, now teaching across the globe.",
  platforms: [
    { name: "Google", score: "5.0" },
    { name: "Facebook", score: "5.0" },
    { name: "Yoga Alliance", score: "5.0" },
    { name: "Trustpilot", score: "5.0" },
  ],
};

export const faqHome = [
  { q: "What is a yoga teacher training course?", a: "A complete course that trains you to teach yoga — asana, pranayama, meditation, philosophy, anatomy and teaching methodology." },
  { q: "Is Bali a good place for yoga teacher training?", a: "Yes. Balinese Hindu culture, temples, rice paddies and a thriving international yoga community make it ideal." },
  { q: "How do I reach the ashram from Ngurah Rai Airport?", a: "Take a taxi or private transfer directly to the ashram, or ask us to arrange your transport." },
  { q: "Why choose Ubud Yoga Ashram?", a: "Highly qualified teachers, a thorough programme, tropical surroundings, rich Balinese culture and fair tuition." },
  { q: "What can I do after completing the course?", a: "With certification you can teach yoga anywhere in the world — demand for certified teachers keeps rising." },
  { q: "Do I need prior experience?", a: "No — not for 100, 200 or 500 hour courses. You must complete a 200 hour training before the 300 hour." },
  { q: "How many students are in each batch?", a: "We limit batches to 15–20 students so everyone gets individual attention." },
  { q: "What language are classes taught in?", a: "English. Teachers can clarify in Bahasa Indonesia or Hindi when needed." },
];

export const charity = {
  title: "Plant a Seed. Change a Life.",
  line: "Helping young minds bloom through simple kindness and community care.",
  points: [
    "10% of all revenue goes to local charities every year.",
    "Schooling and basic needs for children of Balinese villages.",
    "Every enrolment supports the cause — yoga combined with Seva.",
  ],
  image: { src: "/gallery/garib.webp", alt: "Children supported by Ubud Yoga Ashram's education programme" },
};

export const reach = {
  title: "How to Reach Ubud Yoga Ashram",
  items: [
    { title: "By Air", text: "Fly into Ngurah Rai International Airport, Denpasar — then a taxi or our scheduled shuttle to the ashram." },
    { title: "By Road", text: "Taxi or private car from the airport, 30–90 minutes. Paid transfers can be arranged both ways." },
    { title: "By Scooter", text: "Rent a scooter to explore beaches, temples and rice fields — we'll connect you with a trusted rental." },
  ],
};

export const footerAbout =
  "Bringing the authentic teachings of yoga back to yoga, on and off the mat — a conscious community for the art, science and philosophy of yoga.";
