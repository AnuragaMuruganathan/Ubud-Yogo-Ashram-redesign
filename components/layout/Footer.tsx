import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { footerLinks, site } from "@/content/site";
import { footerAbout } from "@/content/shared";
import { EnquireButton } from "./Enquiry";
import { ButtonLink } from "@/components/ui/Button";
import { CookieSettingsLink } from "./CookieBanner";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-terra-deep text-white">
      {/* closing CTA band */}
      <div className="container-x pt-8 md:pt-10">
        <div className="relative grid overflow-hidden rounded-[2rem] bg-terra lg:grid-cols-[1.15fr_0.85fr]" data-reveal>
          <svg
            aria-hidden
            viewBox="0 0 600 600"
            className="pointer-events-none absolute -left-40 -bottom-56 size-[30rem] opacity-15 motion-safe:animate-[spin_70s_linear_infinite]"
          >
            <path fill="#fff" d="M421 89c56 40 99 104 103 173s-31 142-86 192-130 76-201 63-139-64-167-131 0-150 46-214 115-110 179-120 70 0 126 37z" />
          </svg>

          <div className="relative flex flex-col justify-center gap-5 p-7 sm:p-10 lg:gap-4 lg:px-12 lg:py-9">
            <p className="label-caps text-white/90">Yoga Alliance certified · Ubud, Bali</p>
            <h2 className="h-section max-w-3xl">
              Begin your yoga journey in the spiritual heart of Bali.
            </h2>
            <p className="max-w-lg text-lg text-white/90">
              Tell us what you&apos;re looking for and we&apos;ll help you choose the right course and dates.
            </p>
            <div className="flex flex-wrap gap-3">
              <EnquireButton variant="light">Enquire now</EnquireButton>
              <ButtonLink href={site.whatsapp} variant="ghost">
                WhatsApp us
              </ButtonLink>
            </div>
          </div>

          <div className="relative min-h-64 sm:min-h-80 lg:min-h-full">
            <Image
              src="/gallery/gallery_img7_1787394351.webp"
              alt="Seated yoga stretch in a tropical garden"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[70%_center]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-terra/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-terra lg:via-terra/10" />
          </div>
        </div>
      </div>

      <div className="container-x grid gap-8 py-8 md:grid-cols-12 md:gap-8 md:py-7">
        <div className="md:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Ubud Yoga Ashram — home">
            <Image src={site.logoCircle} alt="" width={56} height={56} className="size-14" />
            <span className="flex flex-col leading-none">
              <span className="text-[1.7rem] font-bold tracking-[0.02em]">UBUD</span>
              <span className="mt-1 text-[0.7rem] font-bold tracking-[0.2em] text-white/80">YOGA ASHRAM</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-white/85">{footerAbout}</p>
          <div className="mt-5 flex gap-2">
            {[
              { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: site.social.youtube, label: "YouTube", Icon: YoutubeIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-terra"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        {footerLinks.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <h3 className="label-caps text-white/80">{col.title}</h3>
            <ul className="mt-2 grid">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-white/90 transition hover:text-white hover:underline underline-offset-4 md:min-h-7">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="md:col-span-4">
          <h3 className="label-caps text-white/80">Contact</h3>
          <ul className="mt-3 grid gap-1 text-white/90">
            <li>
              <a href={site.mapLink} target="_blank" rel="noopener" className="flex min-h-11 gap-3 py-2.5 hover:text-white md:min-h-9 md:py-1.5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-coral-soft" aria-hidden />
                {site.address}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 hover:text-white md:min-h-9">
                <Phone className="size-5 shrink-0 text-coral-soft" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 hover:text-white md:min-h-9">
                <Mail className="size-5 shrink-0 text-coral-soft" aria-hidden />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-1 py-3 text-sm md:py-1.5 text-white/80 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Ubud Yoga Ashram. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/course-payment" className="inline-flex min-h-11 items-center hover:text-white">
              Payment terms
            </Link>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
    </footer>
  );
}
