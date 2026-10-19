import Image, { type ImageProps } from "next/image";

/** Public asset paths keep their original (space-containing) filenames. */
export const assetUrl = (src: string) => (src.startsWith("http") ? src : encodeURI(src));

type PicProps = Omit<ImageProps, "src" | "fill"> & {
  src: string;
  /** wrapper classes — the wrapper is the sizing box (image fills it) */
  className?: string;
  imgClassName?: string;
  parallax?: number;
};

/** Fill-mode image inside a sized, overflow-hidden box. */
export function Pic({ src, alt, className = "", imgClassName = "", sizes = "100vw", parallax, ...rest }: PicProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={assetUrl(src)}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${parallax ? "scale-[1.18]" : ""} ${imgClassName}`}
        data-parallax={parallax}
        {...rest}
      />
    </div>
  );
}
