import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectStillsProps {
  images: string[];
  metadata?: Project["stillsMetadata"];
  title: string;
  fit?: "cover" | "contain";
  layout?: "stack" | "grid";
}

export function ProjectStills({
  images,
  metadata,
  title,
  fit = "cover",
  layout = "stack",
}: ProjectStillsProps) {
  if (images.length === 0) return null;

  const isGrid = layout === "grid";
  const sizes = isGrid
    ? "(max-width: 767px) 100vw, 50vw"
    : "(max-width: 1440px) 100vw, 1440px";

  return (
    <div
      className={
        isGrid
          ? "mt-16 grid grid-cols-1 gap-2 md:mt-20 md:grid-cols-2"
          : "mt-16 space-y-2 md:mt-20"
      }
    >
      {images.map((src, index) =>
        fit === "contain" ? (
          <figure key={`${src}-${index}`} className="w-full bg-bg">
            <Image
              src={src}
              alt={metadata?.alt[index] ?? `${title}, frame ${index + 1}`}
              width={metadata?.width ?? 1920}
              height={metadata?.height ?? 1080}
              className="h-auto w-full"
              sizes={sizes}
              priority={index === 0}
            />
          </figure>
        ) : (
          <figure
            key={`${src}-${index}`}
            className="relative aspect-[2.39/1] w-full overflow-hidden bg-bg"
          >
            <Image
              src={src}
              alt={`${title}, frame ${index + 1}`}
              fill
              className="object-cover"
              sizes={sizes}
              priority={index === 0}
            />
          </figure>
        ),
      )}
    </div>
  );
}
