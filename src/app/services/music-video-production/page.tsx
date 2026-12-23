import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import { getVimeoPublication } from "@/data/vimeo-metadata";
import { getProjectBySlug } from "@/lib/projects";
import {
  buildServiceBreadcrumbJsonLd,
  buildServiceJsonLd,
  createPageMetadata,
  pageSeo,
} from "@/lib/seo";
import { VideoPreview } from "./VideoPreview";

const featured = {
  slug: "morten-artbat-hollow",
  title: "Hollow",
  artist: "MORTEN & ARTBAT feat. Bonn",
  alt: "A woman rides in a shopping cart between library shelves in Hollow.",
};

const selected = [
  {
    slug: "artbat-braev-humans",
    title: "Humans",
    artist: "ARTBAT feat. Braev",
    alt: "A woman in a red beanie shields her eyes from the sun in Humans.",
  },
  {
    slug: "morten-artbat-culture",
    title: "Culture",
    artist: "MORTEN & ARTBAT",
    alt: "A hand reaches for the cassette deck of a silver boombox in Culture.",
  },
];

const steps = [
  {
    title: "The Treatment",
    copy: "Send a demo or a finished mix. We listen with you, talk through references and write a treatment that shows how the story and performance fit the track.",
  },
  {
    title: "The Shoot",
    copy: "We scout locations, cast performers and build the crew. For a dance sequence, we plan the camera moves with the dancers so the frame follows the choreography.",
  },
  {
    title: "The Edit",
    copy: "We cut to the track and review the first pass with you. Once the edit is locked, we finish the color grade and deliver the full video and any vertical teasers for release.",
  },
];

const ogImage = getProjectBySlug(featured.slug)?.thumbnail;
const meta = createPageMetadata({ ...pageSeo.musicVideo, ogImage });

export const metadata: Metadata = {
  ...meta,
  twitter: { ...meta.twitter, images: ogImage ? [ogImage] : undefined },
};

function Film({
  film,
  priority = false,
}: {
  film: typeof featured;
  priority?: boolean;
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
    <figure>
      <VideoPreview
        title={`${film.title} — ${film.artist}`}
        vimeoId={project.vimeoId}
        vimeoHash={project.vimeoHash}
        duration={time}
      >
        <Image
          src={project.thumbnail}
          alt={film.alt}
          fill
          priority={priority}
          sizes={
            priority
              ? "(min-width: 1536px) 744px, (min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1536px) 720px, (min-width: 768px) 50vw, 100vw"
          }
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
        />
      </VideoPreview>
      <figcaption className="mt-3 grid grid-cols-[1fr_auto] items-center gap-x-3">
        <p className="text-display text-xl md:text-2xl">{film.title}</p>
        <p className="col-span-2 row-start-2 text-sm text-[#b5b5b5] md:text-base">
          {film.artist}
        </p>
        <Link
          href={`/work/${project.slug}`}
          className="text-nav link-arrow col-start-2 row-start-1 -my-1 min-h-11"
          aria-label={`View project — ${film.title}`}
        >
          View project <span aria-hidden="true">↗</span>
        </Link>
      </figcaption>
    </figure>
  );
}

export default function MusicVideoProductionPage() {
  const structuredData = [
    buildServiceJsonLd("musicVideo"),
    buildServiceBreadcrumbJsonLd("musicVideo"),
  ];

  return (
    <article className="section-padding pt-[calc(7rem+env(safe-area-inset-top,0px))] md:pt-[calc(9rem+env(safe-area-inset-top,0px))]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-content">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div>
            <Link href="/services" className="link-arrow text-caption -mt-3 mb-1 min-h-11">
              <span aria-hidden="true">←</span> Services
            </Link>
            <h1 className="text-display text-[clamp(1.625rem,11vw_-_0.4rem,3.75rem)] leading-[1.05] tracking-[0.035em] lg:text-[clamp(2.45rem,4.1vw,4rem)]">
              <span className="block">Music Video</span>{" "}
              <span className="block">Production</span>{" "}
              <span className="block">in Los Angeles</span>
            </h1>
            <p className="mt-7 max-w-[28rem] text-base leading-relaxed text-[#b5b5b5] xl:text-lg">
              23 Films produces music videos for artists and record labels.
              We direct and shoot at our North Hollywood studio and on location
              across Los Angeles, then edit and grade the film with you.
            </p>
            <Link href="/contact" className="link-arrow text-nav mt-6 min-h-11">
              Start a Project <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Film film={featured} priority />
        </div>

        <section className="mt-16 md:mt-24" aria-labelledby="selected-videos">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h2 id="selected-videos" className="text-display text-3xl md:text-4xl xl:text-5xl">
              Selected Music Videos
            </h2>
            <Link href="/work" className="link-arrow text-nav min-h-11">
              All Work <span aria-hidden="true">→</span>
            </Link>
          </div>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-9">
            {selected.map((film) => (
              <Film key={film.slug} film={film} />
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="process">
          <h2 id="process" className="text-display text-3xl md:text-4xl xl:text-5xl">
            From Track to Final Cut
          </h2>
          <LineReveal className="my-8 md:my-12" />
          <div className="grid gap-9 md:grid-cols-3 md:gap-12">
            {steps.map(({ title, copy }, i) => (
              <ScrollReveal key={title} delay={i * 80}>
                <h3 className="text-display text-xl md:text-2xl">{title}</h3>
                <p className="mt-4 text-base leading-relaxed text-[#b5b5b5]">{copy}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-border pt-14 md:mt-28 md:pt-20">
          <h2 className="text-display text-3xl md:text-4xl xl:text-5xl">
            Send Your Track
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-[#b5b5b5]">
            Send a private listening link, your release date and a budget range.
            If you already have a treatment or a few visual references, include those too.
          </p>
          <a
            className="link-arrow mt-5 min-h-11 text-lg"
            href={`mailto:${siteConfig.email}?subject=Music%20video%20production`}
          >
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </article>
  );
}
