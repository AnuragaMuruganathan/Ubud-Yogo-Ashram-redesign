import type { Metadata, Viewport } from "next";
import { Noto_Serif_Devanagari, Ubuntu } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { EnquiryProvider } from "@/components/layout/Enquiry";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { site } from "@/content/site";

// The logo wordmark is set in Ubuntu Bold — used for the entire site.
const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

// Sanskrit shloka only — Ubuntu has no Devanagari glyphs (downloads only when those glyphs appear)
const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500"],
  variable: "--font-noto-deva",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Best Yoga Teacher Training in Ubud, Bali, Indonesia | Ubud Yoga Ashram",
    template: "%s",
  },
  description:
    "Yoga Alliance-certified 100, 200, 300 and 500 hour yoga teacher training courses in Ubud, Bali. Authentic Hatha, Ashtanga & Vinyasa training in Indonesia's wellness capital.",
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, type: "website", images: ["/gallery/course_bg_1786942468.webp"] },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "EducationalOrganization"],
  name: site.name,
  url: site.url,
  logo: `${site.url}${site.logoCircle}`,
  image: `${site.url}/gallery/course_bg_1786942468.webp`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Bisma",
    addressLocality: "Ubud",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: -8.5112383, longitude: 115.2537640 },
  sameAs: Object.values(site.social),
};

export const viewport: Viewport = {
  themeColor: "#fffaea",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${ubuntu.variable} ${devanagari.variable}`} suppressHydrationWarning>
      <head>
        {/* Pre-paint: enable reveal states only when JS runs and motion is allowed */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion-ok')",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-terra px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <EnquiryProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppFab />
            <CookieBanner />
          </EnquiryProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
