"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { site } from "@/content/site";
import { getLenis } from "@/components/providers/MotionProvider";
import { Button } from "@/components/ui/Button";
import { useFocusTrap } from "@/components/ui/useFocusTrap";

type Ctx = { open: (course?: string) => void };
const EnquiryContext = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

const UNDECIDED = "Not sure yet — help me choose";

const COURSES = [
  "100 Hour Yoga TTC",
  "200 Hour Yoga TTC",
  "300 Hour Yoga TTC",
  "500 Hour Yoga TTC",
  "Sound Healing Course",
  "Prenatal & Postnatal Yoga",
  "Yin Yoga Course",
  "Aerial Yoga Course",
  "Ayurveda Course",
  "Yoga Retreat",
];

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [course, setCourse] = useState<string | undefined>();
  const open = useCallback((c?: string) => {
    setCourse(c);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>{isOpen && <EnquiryModal course={course} onClose={close} />}</AnimatePresence>
    </EnquiryContext.Provider>
  );
}

// 16px text so iOS Safari doesn't zoom on focus; solid focus ring
const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-terra focus-visible:ring-2 focus-visible:ring-terra aria-[invalid=true]:border-terra";

type Errors = Partial<Record<"name" | "email", string>>;

function Label({ children, optional }: { children: React.ReactNode; optional?: boolean }) {
  return (
    <span>
      {children}
      {optional ? <span className="font-normal text-muted"> (optional)</span> : <span className="text-terra"> *</span>}
    </span>
  );
}

function EnquiryModal({ course, onClose }: { course?: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const downOnBackdrop = useRef(false);
  const [errors, setErrors] = useState<Errors>({});

  useFocusTrap(dialogRef, onClose, "input");

  useEffect(() => {
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
    };
  }, []);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = email ? "That email doesn't look right — check for typos." : "Please add your email.";
    setErrors(next);
    const firstBad = (Object.keys(next) as (keyof Errors)[])[0];
    if (firstBad) {
      form.querySelector<HTMLInputElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    const msg = [
      `Namaste! I'd like to enquire about: ${d.get("course")}`,
      `Name: ${name}`,
      `Email: ${email}`,
      d.get("phone") ? `Phone: ${d.get("phone")}` : "",
      d.get("message") ? `Message: ${d.get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = `${site.whatsapp}?text=${encodeURIComponent(msg)}`;
    // popup blocked → continue in the same tab so the message isn't lost
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
    onClose();
  }

  const errorId = (k: keyof Errors) => (errors[k] ? `enq-${k}-error` : undefined);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      // close only when the press both starts and ends on the backdrop (text selection drags stay safe)
      onMouseDown={(e) => (downOnBackdrop.current = e.target === e.currentTarget)}
      onClick={(e) => downOnBackdrop.current && e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-cream p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 380, damping: 34 } }}
        exit={{ y: 24, opacity: 0, transition: { duration: 0.18 } }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full text-muted transition hover:bg-white hover:text-ink"
        >
          <X className="size-5" aria-hidden />
        </button>
        <h2 id="enquiry-title" className="pr-10 text-2xl font-bold text-ink sm:text-3xl">
          Begin your journey
        </h2>
        <p className="mt-1.5 text-muted">
          Fill this in and we&apos;ll open WhatsApp with your message ready to send. We reply within a day.
        </p>

        <form onSubmit={submit} className="mt-6 grid gap-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">
              <Label>Full name</Label>
              <input
                name="name"
                autoComplete="name"
                required
                aria-invalid={!!errors.name}
                aria-describedby={errorId("name")}
                className={field}
              />
              {errors.name && (
                <span id="enq-name-error" className="text-sm font-medium text-terra">
                  {errors.name}
                </span>
              )}
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              <Label>Email</Label>
              <input
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                required
                aria-invalid={!!errors.email}
                aria-describedby={errorId("email")}
                className={field}
              />
              {errors.email && (
                <span id="enq-email-error" className="text-sm font-medium text-terra">
                  {errors.email}
                </span>
              )}
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">
              <Label optional>Phone / WhatsApp</Label>
              <input name="phone" type="tel" autoComplete="tel" className={field} />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              <Label optional>Course</Label>
              <select name="course" defaultValue={course ?? UNDECIDED} className={field}>
                {[...new Set([...(course ? [course] : []), UNDECIDED, ...COURSES])].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            <Label optional>Message</Label>
            <textarea name="message" rows={3} className={field} placeholder="Preferred dates, questions…" />
          </label>
          <button
            type="submit"
            className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-terra px-6 font-medium text-white transition hover:bg-terra-deep active:scale-[0.98]"
          >
            Continue on WhatsApp
          </button>
          <p className="text-center text-sm text-muted">
            No WhatsApp? Email{" "}
            <a className="inline-block py-1 font-medium text-terra underline underline-offset-2" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </form>
      </motion.div>
    </motion.div>
  );
}

/** Client button that opens the enquiry modal — usable from server components. */
export function EnquireButton({
  course,
  children = "Enquire now",
  ...rest
}: { course?: string; children?: React.ReactNode } & Omit<React.ComponentProps<typeof Button>, "children" | "onClick">) {
  const { open } = useEnquiry();
  return (
    <Button onClick={() => open(course)} {...rest}>
      {children}
    </Button>
  );
}
