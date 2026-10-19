"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { nav, site, type NavGroup } from "@/content/site";
import { useEnquiry } from "./Enquiry";
import { getLenis } from "@/components/providers/MotionProvider";
import { useFocusTrap } from "@/components/ui/useFocusTrap";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Ubud Yoga Ashram — home">
      <Image src={site.logoCircle} alt="" width={64} height={64} priority className="size-13 md:size-16" />
      <span className={`flex flex-col leading-none text-coral`}>
        <span className="text-[1.7rem] font-bold tracking-[0.02em] md:text-[2rem]">UBUD</span>
        <span className="mt-1 text-[0.7rem] font-bold tracking-[0.2em] md:text-[0.82rem]">YOGA ASHRAM</span>
      </span>
    </Link>
  );
}

function NavLinkItem({ href, external, children, className }: { href: string; external?: boolean; children: React.ReactNode; className?: string }) {
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Dropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLLIElement>(null);
  const active = group.items?.some((i) => i.href === pathname);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className={`flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[1.05rem] font-medium transition-colors text-ink/80 hover:text-terra ${active ? "text-terra" : ""}`}
      >
        {group.label}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 500, damping: 36 }}
            className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3"
          >
            <ul className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgb(43_37_34/0.35)] ring-1 ring-line">
              {group.items!.map((item) => (
                <li key={item.href}>
                  <NavLinkItem
                    href={item.href}
                    external={item.external}
                    className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-cream"
                  >
                    <span>
                      <span className="block text-[1.08rem] font-medium text-ink group-hover:text-terra">{item.label}</span>
                      {item.note && <span className="block text-sm text-muted">{item.note}</span>}
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 text-terra opacity-0 transition group-hover:opacity-100" />
                  </NavLinkItem>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const { open } = useEnquiry();
  const headerRef = useRef<HTMLElement>(null);
  const closeMobile = useCallback(() => setMobile(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobile(false), [pathname]);
  useEffect(() => {
    if (mobile) getLenis()?.stop();
    else getLenis()?.start();
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled && !mobile ? "bg-cream/85 shadow-[0_1px_0_rgb(234_223_200)] backdrop-blur-xl" : ""
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-4 px-6! md:h-24 md:px-10! xl:justify-center xl:gap-[clamp(1.25rem,3.5vw,5rem)] xl:px-16!">
          <div className="shrink-0">
            <Logo />
          </div>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              {nav.map((g) =>
                g.items ? (
                  <Dropdown key={g.label} group={g} />
                ) : (
                  <li key={g.label}>
                    <Link
                      href={g.href!}
                      className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[1.05rem] font-medium transition-colors text-ink/80 hover:text-terra ${pathname === g.href ? "text-terra" : ""}`}
                    >
                      {g.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className={`hidden size-11 place-items-center rounded-full transition md:grid text-terra hover:bg-white`}
            >
              <Phone className="size-[1.1rem]" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => open()}
              className={`hidden min-h-11 items-center whitespace-nowrap rounded-full px-5 text-[1rem] font-medium transition sm:inline-flex bg-terra text-white hover:bg-terra-deep`}
            >
              Enquire now
            </button>
            <button
              type="button"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile((m) => !m)}
              aria-controls="mobile-nav"
              className={`grid size-11 place-items-center rounded-full transition xl:hidden text-ink hover:bg-white`}
            >
              {mobile ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>{mobile && <MobileMenu headerRef={headerRef} onClose={closeMobile} onEnquire={() => open()} />}</AnimatePresence>
    </header>
  );
}

function MobileMenu({
  headerRef,
  onClose,
  onEnquire,
}: {
  headerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  onEnquire: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>("Teacher Training");
  // header bar (incl. the close toggle) + menu stay interactive; the page behind goes inert
  useFocusTrap(headerRef, onClose, "#mobile-nav button, #mobile-nav a");
  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.3, ease: [0.65, 0, 0.35, 1] } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 top-20 -z-10 overflow-y-auto bg-cream md:top-24 xl:hidden"
    >
      <nav id="mobile-nav" aria-label="Mobile" className="container-x flex min-h-full flex-col pb-8 pt-2">
        <ul className="divide-y divide-line">
          {nav.map((g, i) => (
            <motion.li
              key={g.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.08 + i * 0.04 } }}
            >
              {g.items ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded === g.label}
                    onClick={() => setExpanded((e) => (e === g.label ? null : g.label))}
                    className="flex min-h-14 w-full items-center justify-between text-left text-2xl font-bold text-ink"
                  >
                    {g.label}
                    <ChevronDown
                      aria-hidden
                      className={`size-5 text-terra transition-transform duration-300 ${expanded === g.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded === g.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        {g.items.map((item) => (
                          <li key={item.href}>
                            <NavLinkItem
                              href={item.href}
                              external={item.external}
                              className="flex min-h-11 items-center justify-between pb-1 text-[1.05rem] text-muted hover:text-terra"
                            >
                              {item.label}
                              {item.note && <span className="text-sm text-muted">{item.note}</span>}
                            </NavLinkItem>
                          </li>
                        ))}
                        <li className="h-3" />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link href={g.href!} className="flex min-h-14 items-center text-2xl font-bold text-ink">
                  {g.label}
                </Link>
              )}
            </motion.li>
          ))}
        </ul>
        <div className="mt-auto grid gap-3 pt-8">
          <button
            type="button"
            onClick={onEnquire}
            className="min-h-12 rounded-full bg-terra font-medium text-white transition hover:bg-terra-deep"
          >
            Enquire now
          </button>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="min-h-12 rounded-full bg-white text-center font-medium leading-[3rem] text-ink ring-1 ring-line">
            WhatsApp {site.phone}
          </a>
        </div>
      </nav>
    </motion.div>
  );
}
