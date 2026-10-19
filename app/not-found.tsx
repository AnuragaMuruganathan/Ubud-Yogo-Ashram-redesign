import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-cream px-4 pb-16 pt-28 text-center">
      <div className="max-w-lg">
        <Image src={site.logo} alt="" width={140} height={140} className="mx-auto size-32 object-contain" />
        <h1 className="mt-4 h-page font-bold leading-tight text-ink">This path leads nowhere — yet.</h1>
        <p className="mt-3 text-lg text-muted">The page you&apos;re looking for has moved or no longer exists.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/#courses" variant="outline" arrow={false}>
            View courses
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
