import { getOriginalCover } from "@/data/original-covers";
import Image, { type ImageProps } from "next/image";

type CoverProps = Omit<ImageProps, "src" | "width" | "height"> & { src: string };

// The three sizes in /work/covers are already encoded from the same master.
// Serve them directly to avoid recompressing film grain and title lettering.
export function ProjectCover({ src, alt, ...props }: CoverProps) {
  if (!src.startsWith("/work/covers/")) {
    return <Image src={src} alt={alt} {...props} unoptimized={!!getOriginalCover(src) || props.unoptimized} />;
  }
  const { priority, sizes, ...rest } = props;
  const base = src.slice(0, -".webp".length);
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${base}-768.webp 768w, ${base}-1200.webp 1200w, ${src} 1920w`}
        sizes={sizes}
      />
      <Image
        {...rest}
        src={src}
        alt={alt}
        unoptimized
        loading={priority ? "eager" : rest.loading}
        fetchPriority={priority ? "high" : rest.fetchPriority}
      />
    </picture>
  );
}
