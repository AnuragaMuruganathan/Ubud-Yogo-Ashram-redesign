import type { Page } from "../types";

const page: Page = {
  slug: "course-payment",
  meta: {
    title: "Course Fees & Payment | Ubud Yoga Ashram, Bali",
    description:
      "View course fees, payment options, and enrollment details for our Yoga Alliance-certified yoga teacher training courses in Ubud, Bali, Indonesia.",
  },
  kind: "payment",
  blocks: [
    {
      type: "hero",
      title: "Courses & Payment",
      subtitle: "Secure payment options for your transformation journey.",
      image: {
        src: "/gallery/DSC07704 (Large).webp",
        alt: "Students in white at the ashram opening ceremony",
      },
    },
    {
      type: "accounts",
      title: "Payment Methods",
      methods: [
        {
          title: "Online Payment",
          text: "Credit or debit card and net banking through a secure, SSL-protected gateway with instant confirmation.",
        },
        {
          title: "Bank Transfer",
          text: "International wire or SWIFT transfer to our account, in multiple currencies with low transfer fees.",
        },
        {
          title: "PayPal",
          text: "Fast express checkout with buyer protection in 180+ countries, no card details required.",
        },
        {
          title: "International Students: PayPal Advance",
          text: "Advance fee for all courses: US $220 (200 USD + 20 USD PayPal charge).",
        },
        {
          title: "Indian Students: UPI",
          text: "Scan the QR code, or pay by G-Pay to +91 8445262826 or UPI ID rishikeshyogaashram@okhdfcbank.",
          image: { src: "/image/qr-1.webp", alt: "UPI QR code for paying course fees" },
        },
      ],
      accounts: [
        {
          title: "USD Account",
          rows: [
            { label: "Bank Name", value: "HDFC Bank" },
            { label: "Account Holder Name", value: "Arvind Singh Negi" },
            { label: "Account Number", value: "50200091799828" },
            { label: "SWIFT Code", value: "HDFCINBBXXX" },
            { label: "Bank Address", value: "Rishikesh - Railway Road Pin Code – 249201" },
          ],
        },
        {
          title: "INR Account",
          rows: [
            { label: "Bank Name", value: "HDFC Bank" },
            { label: "Account Holder Name", value: "Arvind Singh Negi" },
            { label: "Account Number", value: "50200091799828" },
            { label: "IFSC Code", value: "HDFC0000725" },
            { label: "Branch", value: "Rishikesh" },
          ],
        },
      ],
      notes: [
        "Mention your full name and course name in the transaction reference.",
        "Send payment confirmation to our WhatsApp: +91 8445262826.",
        "Bank transfers may take 2-3 business days to confirm.",
        "Advance booking requires a minimum 20% deposit.",
        "The balance can be paid in cash on arrival (USD/EUR/INR).",
        "International transfers carry a 5% transaction fee.",
      ],
    },
    {
      type: "accordion",
      title: "Terms and Conditions",
      lead: "By making a payment, you confirm you have read, understood and agree to these terms.",
      items: [
        {
          q: "Payment Terms",
          a: "How deposits and balances are paid.",
          list: [
            "Advance booking requires a minimum 20% deposit.",
            "Full payment must be completed before the course starts.",
            "All prices are in USD unless specified otherwise.",
            "A 5% transaction fee applies to international transfers.",
            "Cash payments are accepted on arrival (USD/EUR/INR).",
          ],
        },
        {
          q: "Cancellation Policy",
          a: "Refunds depend on how far ahead of the start date you cancel.",
          list: [
            "60+ days before: full refund minus processing fee.",
            "30-59 days before: 50% refund of the total amount.",
            "15-29 days before: 25% refund of the total amount.",
            "Less than 15 days before: no refund.",
            "Medical emergencies are considered case by case.",
          ],
        },
        {
          q: "Transfer Policy",
          a: "You may move your booking to a later course once.",
          list: [
            "One-time transfer allowed to future dates.",
            "Request the transfer at least 30 days before the course.",
            "Valid for 12 months from the original booking.",
            "Subject to availability and any price difference.",
            "No transfers after the course has begun.",
          ],
        },
        {
          q: "General Terms",
          a: "What every student needs before arriving.",
          list: [
            "International students need a valid passport.",
            "Students are responsible for their own visa arrangements.",
            "Travel insurance is strongly recommended.",
            "Minimum age is 18 years.",
            "Basic English proficiency is required.",
          ],
        },
      ],
    },
    { type: "shared", key: "reach" },
  ],
};

export default page;
