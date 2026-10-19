import type { Page } from "../types";

const page: Page = {
  slug: "food-and-accommodation-in-bali",
  meta: {
    title: "Food & Accommodation | Ubud Yoga Ashram, Bali",
    description:
      "Explore comfortable accommodation and nourishing vegetarian meals at Ubud Yoga Ashram. Stay steps away from Bali's rice terraces and jungle during your yoga teacher training.",
  },
  kind: "info",
  blocks: [
    {
      type: "hero",
      title: "Food & Accommodation",
      subtitle: "Ayurvedic vegetarian meals and peaceful rooms surrounded by Bali's tropical greenery.",
      image: {
        src: "/gallery/facilities_hero_1786957034.webp",
        alt: "The Ubud Yoga Ashram property surrounded by tropical gardens",
      },
    },
    {
      type: "intro",
      title: "Our Property",
      lines: [
        "Our ashram sits in a clean, peaceful and safe area of Ubud.",
        "Lush vegetation and tropical gardens create a graceful setting for your practice.",
        "Rooms for teacher training students are large, airy and well ventilated.",
      ],
      bullets: [
        "Double bed",
        "Side drawers",
        "Locker",
        "Coffee table",
        "Iron",
        "Attached bathrooms",
        "24-hour water",
        "Cupboard",
        "Free Wi-Fi",
      ],
      images: [
        {
          src: "/gallery/gallery_img5_1787394351.webp",
          alt: "Garden view at the ashram in Ubud",
        },
      ],
      imageSide: "right",
    },
    {
      type: "cards",
      title: "Food That Nourishes Body and Soul",
      lead: "Fresh vegetarian meals with mild spices and Ayurvedic principles. Afternoon tea daily; vegan and gluten-free options on request.",
      variant: "image",
      columns: 3,
      items: [
        {
          title: "Energizing Breakfast",
          meta: "8:30 AM - 10:00 AM",
          text: "Seasonal fruits, organic yogurt, herbal teas, fresh juices, parathas, dosas, homemade jams and honey.",
          image: {
            src: "/gallery/DSC09440 (Large).webp",
            alt: "A healthy breakfast of fruit and fresh dishes at the ashram",
          },
        },
        {
          title: "Nourishing Lunch",
          meta: "1:00 PM - 2:00 PM",
          text: "Protein-rich lentils and legumes, vegetable curries, brown rice, whole wheat chapati, salads and chutneys.",
          image: {
            src: "/gallery/DSC09466 (Large).webp",
            alt: "A nutritious vegetarian lunch served at the ashram",
          },
        },
        {
          title: "Light Dinner",
          meta: "7:30 PM - 8:30 PM",
          text: "Light vegetable soups, steamed vegetables and grains, digestive herbal teas and seasonal fruit desserts.",
          image: {
            src: "/gallery/DSC09466 (Large).webp",
            alt: "A light vegetarian dinner at the ashram",
          },
        },
      ],
    },
    {
      type: "cards",
      title: "Accommodation",
      lead: "Shared and private rooms with modern amenities. Most open onto balconies overlooking Bali's landscapes and rice fields.",
      variant: "image",
      columns: 3,
      items: [
        {
          title: "Shared Room",
          meta: "Most Popular",
          text: "Twin beds, shared bathroom, personal locker, free Wi-Fi, daily housekeeping and common area access.",
          image: {
            src: "/gallery/20250701_112048 (Large).webp",
            alt: "A shared twin room for students at the ashram",
          },
        },
        {
          title: "Private Room",
          meta: "Premium",
          text: "Queen bed, private bathroom, air conditioning and heating, balcony view, mini fridge, desk and chair.",
          image: {
            src: "/gallery/20250701_112221 (Large).webp",
            alt: "A private room with queen bed at the ashram",
          },
        },
        {
          title: "Premium Campus",
          meta: "Campus",
          text: "Peaceful natural surroundings, clean facilities and a friendly environment for focused learning and rest.",
          image: {
            src: "/gallery/room3_1787394541.webp",
            alt: "The ashram campus and its natural surroundings",
          },
        },
      ],
    },
    {
      type: "gallery",
      title: "A Glimpse of Food & Stay",
      images: [
        { src: "/gallery/gallery_img1_1787394351.webp", alt: "The ashram dining hall" },
        { src: "/gallery/DSC09466 (Large).webp", alt: "Fresh vegetarian dishes from the ashram kitchen" },
        { src: "/gallery/gallery_img3_1787394351.webp", alt: "Interior of a student room" },
        { src: "/gallery/gallery_img4_1787394386.webp", alt: "Fresh ingredients for ashram meals" },
        { src: "/gallery/gallery_img5_1787394351.webp", alt: "Garden view at the ashram" },
        { src: "/gallery/gallery_img6_1787394351.webp", alt: "Meals being prepared in the kitchen" },
        { src: "/gallery/gallery_img7_1787394351.webp", alt: "Common area for students" },
        { src: "/gallery/gallery_img8_1787394351.webp", alt: "View from the ashram terrace" },
      ],
    },
    {
      type: "cards",
      title: "Why Choose Our Food & Accommodation",
      variant: "tile",
      columns: 4,
      items: [
        {
          title: "Ayurvedic Food",
          text: "Vegetarian meals from traditional recipes, based on Ayurvedic principles for body, mind and soul.",
        },
        {
          title: "Quiet Environment",
          text: "Surrounded by nature, a quiet place to rest and meditate.",
        },
        {
          title: "Modern Facilities",
          text: "Hot water, Wi-Fi and clean bathrooms keep your stay comfortable.",
        },
        {
          title: "Tropical Views",
          text: "Wake to tropical views and fall asleep to the sounds of nature.",
        },
      ],
    },
    { type: "shared", key: "reviews" },
    { type: "shared", key: "reach" },
  ],
};

export default page;
