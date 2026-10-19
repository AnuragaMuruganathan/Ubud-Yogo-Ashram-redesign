export const site = {
  name: "Ubud Yoga Ashram",
  url: "https://ubudyogaashram.com",
  address: "Jl. Bisma, Ubud, Kabupaten Gianyar, Bali 80571, Indonesia",
  phone: "+91 8445262826",
  phoneHref: "tel:+918445262826",
  whatsapp: "https://wa.me/918445262826",
  email: "info@ubudyogaashram.com",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.8778615263445!2d115.25376398885496!3d-8.511238299999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23d4665861755%3A0xc318c5a65883cc7f!2sUbud%20Yoga%20Ashram!5e0!3m2!1sen!2sin!4v1787734746552!5m2!1sen!2sin",
  mapLink: "https://maps.google.com/?q=Ubud+Yoga+Ashram",
  social: {
    instagram: "https://www.instagram.com/ubudyogaashram/",
    facebook: "https://www.facebook.com/ubudyogaashram",
    youtube: "https://www.youtube.com/@ubud_yoga_ashram_Bali",
  },
  logo: "/logo/ubud-large.webp",
  logoCircle: "/logo/ubud-logo-removebg-preview.webp",
};

export type NavLink = { label: string; href: string; note?: string; external?: boolean };
export type NavGroup = { label: string; href?: string; items?: NavLink[] };

export const nav: NavGroup[] = [
  {
    label: "Teacher Training",
    items: [
      { label: "100 Hour Yoga TTC", href: "/100-hour-yoga-teacher-training-in-bali", note: "10 days · Beginner" },
      { label: "200 Hour Yoga TTC", href: "/200-hour-yoga-teacher-training-in-bali", note: "20 days · Most popular" },
      { label: "300 Hour Yoga TTC", href: "/300-hour-yoga-teacher-training-in-bali", note: "26 days · Advanced" },
      { label: "500 Hour Yoga TTC", href: "/500-hour-yoga-teacher-training-in-bali", note: "56 days · Complete" },
    ],
  },
  {
    label: "Short Courses",
    items: [
      { label: "Sound Healing", href: "/sound-healing-course-in-bali" },
      { label: "Prenatal & Postnatal Yoga", href: "/prenatal-postnatal-yoga-teacher-training-in-bali" },
      { label: "Yin Yoga", href: "/yin-yoga-teacher-training-in-bali" },
      { label: "Aerial Yoga", href: "/aerial-yoga-teacher-training-in-bali" },
      { label: "Ayurveda", href: "/ayurveda-course-in-bali" },
    ],
  },
  {
    label: "Retreats",
    items: [
      { label: "7 Days Yoga Retreat", href: "https://www.ubudyogaretreat.com/7-days-yoga-retreat-in-bali.php", external: true },
      { label: "14 Days Yoga Retreat", href: "https://www.ubudyogaretreat.com/14-days-yoga-retreat-in-bali.php", external: true },
      { label: "21 Days Yoga Retreat", href: "https://www.ubudyogaretreat.com/21-days-yoga-retreat-in-bali.php", external: true },
    ],
  },
  {
    label: "Ashram",
    items: [
      { label: "About the School", href: "/about-yoga-school-in-bali" },
      { label: "Our Teachers", href: "/best-yoga-teacher-in-bali" },
      { label: "Food & Accommodation", href: "/food-and-accommodation-in-bali" },
      { label: "FAQ", href: "/frequently-asked-questions" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Payment", href: "/course-payment" },
];

export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: "Ashram",
    links: [
      { label: "Home", href: "/" },
      { label: "About School", href: "/about-yoga-school-in-bali" },
      { label: "Food & Accommodation", href: "/food-and-accommodation-in-bali" },
      { label: "Teachers", href: "/best-yoga-teacher-in-bali" },
      { label: "Payment", href: "/course-payment" },
      { label: "FAQ", href: "/frequently-asked-questions" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Training",
    links: [
      { label: "100 Hour Yoga TTC", href: "/100-hour-yoga-teacher-training-in-bali" },
      { label: "200 Hour Yoga TTC", href: "/200-hour-yoga-teacher-training-in-bali" },
      { label: "300 Hour Yoga TTC", href: "/300-hour-yoga-teacher-training-in-bali" },
      { label: "500 Hour Yoga TTC", href: "/500-hour-yoga-teacher-training-in-bali" },
      { label: "Pre & Postnatal Yoga", href: "/prenatal-postnatal-yoga-teacher-training-in-bali" },
      { label: "Sound Healing", href: "/sound-healing-course-in-bali" },
    ],
  },
];
