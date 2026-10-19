"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KEY = "uya-cookie-consent";
const EVENT = "uya-cookie-open";

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return "unavailable";
  }
}
function write(v: string) {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
}

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!read()) {
      const t = setTimeout(() => setShow(true), 1800);
      return () => clearTimeout(t);
    }
  }, []);
  useEffect(() => {
    const open = () => setShow(true);
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  // lets the WhatsApp button step out of the way while the banner is up
  useEffect(() => {
    document.documentElement.toggleAttribute("data-cookie-open", show);
  }, [show]);

  const choose = (v: "all" | "essential") => {
    write(v);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label="Cookie consent"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0, transition: { duration: 0.2 } }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-sm rounded-2xl bg-white p-4 shadow-[0_20px_60px_-15px_rgb(43_37_34/0.4)] ring-1 ring-line sm:left-5 sm:right-auto"
        >
          <p className="text-sm text-ink">We use cookies to improve the site and understand how it&apos;s used.</p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => choose("all")}
              className="min-h-11 flex-1 rounded-full bg-terra px-4 text-sm font-medium text-white transition hover:bg-terra-deep"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => choose("essential")}
              className="min-h-11 flex-1 rounded-full px-4 text-sm font-medium text-ink ring-1 ring-line transition hover:bg-cream"
            >
              Essential only
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CookieSettingsLink() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENT))} className="inline-flex min-h-11 items-center hover:text-white">
      Cookie settings
    </button>
  );
}
