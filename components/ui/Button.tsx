import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "light" | "ghost" | "outline";

const styles: Record<Variant, string> = {
  primary: "bg-terra text-white hover:bg-terra-deep shadow-[0_10px_30px_-12px_rgb(182_72_61/0.7)]",
  light: "bg-white text-ink hover:bg-cream",
  ghost: "bg-white/10 text-white ring-1 ring-white/40 backdrop-blur-md hover:bg-white/20",
  outline: "text-terra ring-1 ring-terra/40 hover:bg-terra hover:text-white",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium tracking-wide transition-[background-color,color,box-shadow,transform] duration-300 ease-out active:scale-[0.97] cursor-pointer";

function Arrow() {
  return (
    <span className="grid size-6 place-items-center overflow-hidden rounded-full bg-current/15">
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </span>
  );
}

type Common = { variant?: Variant; className?: string; arrow?: boolean; children: React.ReactNode };

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  arrow = true,
  children,
  ...rest
}: Common & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  return external ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" {...rest}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  arrow = true,
  children,
  ...rest
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
