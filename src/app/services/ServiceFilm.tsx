import { ProjectCover } from "@/components/ProjectCover";
import Link from "next/link";
import { getVimeoPublication } from "@/data/vimeo-metadata";
import { getProjectBySlug } from "@/lib/projects";
import { VideoPreview } from "./VideoPreview";

export function ServiceFilm({
  film,
  from,
  catalog = false,
  priority = false,
  stackedCaption = false,
  sizes,
}: {
  from: string;
  catalog?: boolean;
  film: { slug: string; title: string; credit: string; alt: string };
  priority?: boolean;
  stackedCaption?: boolean;
  sizes?: string;
}) {
  const project = getProjectBySlug(film.slug);
  if (!project) return null;
  const publication = getVimeoPublication(project.slug);
  const seconds = publication?.durationSeconds;
  const time = seconds
    ? [Math.floor(seconds / 60), seconds % 60]
        .map((n) => String(n).padStart(2, "0"))
        .join(":")
    : undefined;

  return (
    <figure id={catalog ? undefined : `film-${film.slug}`} className={stackedCaption ? "@container" : undefined}>
      <VideoPreview
        title={[film.title, film.credit].filter(Boolean).join(" — ")}
        vimeoId={project.vimeoId}
        vimeoHash={project.vimeoHash}
        duration={time}
      >
        <ProjectCover
          src={project.thumbnail}
          alt={film.alt}
          fill
          priority={priority}
          sizes={
            sizes ?? (priority
              ? "(min-width: 1536px) 744px, (min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1536px) 720px, (min-width: 768px) 50vw, 100vw")
          }
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
        />
      </VideoPreview>
      {catalog ? (
        <figcaption>
          <span>{film.title}</span>
          <Link href={`/work/${project.slug}?from=${from}`} aria-label={`View project — ${film.title}`}>
            View project <span aria-hidden="true">↗</span>
          </Link>
        </figcaption>
      ) : <figcaption className="mt-3 grid grid-cols-[1fr_auto] items-center gap-x-3">
        <p
          className={stackedCaption
            ? "text-display col-span-2 text-[clamp(1rem,5.85cqw,1.5rem)]"
            : "text-display text-xl md:text-2xl"}
        >
          {film.title}
        </p>
        <p className={`${stackedCaption ? "col-start-1" : "col-span-2"} row-start-2 text-sm text-[#b5b5b5] md:text-base`}>
          {film.credit}
        </p>
        <Link
          href={`/work/${project.slug}?from=${from}`}
          className={`text-nav link-arrow col-start-2 ${stackedCaption ? "row-start-2" : "row-start-1"} -my-1 min-h-11`}
          aria-label={`View project — ${film.title}`}
        >
          View project <span aria-hidden="true">↗</span>
        </Link>
      </figcaption>}
    </figure>
  );
}
