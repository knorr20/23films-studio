import { originalCovers } from "@/data/original-covers";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LineReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import { getProjectBySlug } from "@/lib/projects";
import {
  buildServiceBreadcrumbJsonLd,
  buildServiceJsonLd,
  createPageMetadata,
  pageSeo,
} from "@/lib/seo";
import { ServiceFilm } from "../ServiceFilm";

const featured = {
  slug: "sandy-aouad-beauty-of-poverty",
  title: "Beauty of Poverty",
  credit: "Feature film teaser",
  alt: originalCovers.beautyOfPoverty.alt,
};

const shorts = [
  {
    slug: "who-i-am",
    title: "Who Am I?",
    credit: "Character study",
    alt: "A woman holds her head in her hands in a blue-lit bathroom.",
  },
  {
    slug: "soda-please",
    title: "Soda Please",
    credit: "Short film teaser",
    alt: "TUESDAY across a kitchen scene in Soda Please.",
  },
  {
    slug: "soda-please-ii-teaser",
    title: "Soda Please II",
    credit: "Short film teaser",
    alt: "The Soda Please title in white and red on black.",
  },
];

const feature = getProjectBySlug(featured.slug);
const scenes = [
  {
    src: `/work/${featured.slug}/still01.png`,
    alt: "A woman and a child roll out dough in a sunlit kitchen.",
    title: "The kitchen",
    copy: "We look down over the table as two faces turn toward us. Warm light from the window draws them into the same small space.",
  },
  {
    src: `/work/${featured.slug}/still05.png`,
    alt: "A woman on a curved staircase in a blue room, framed by two armchairs.",
    title: "The staircase",
    copy: "Here the camera stays across the room. A thin line of blue light along the railing leads the eye to a lone figure on the stairs.",
  },
];

const series = [
  {
    title: "The pilot",
    copy: "We pick a scene with the director and test it on camera. How close do we get to the actors? When do we move with them? Those choices shape the rest of the series.",
  },
  {
    title: "Across episodes",
    copy: "We might shoot scenes from six episodes in one kitchen on the same day. We track the light, camera position and actors’ movements so each scene cuts into its own episode.",
  },
  {
    title: "Vertical series",
    copy: "For a 9:16 frame, we can place one actor close to the lens and the other farther back. That way we see both the speaker and the listener’s reaction in a single shot.",
  },
];

const ogImage = feature?.thumbnail;
const meta = createPageMetadata({ ...pageSeo.filmEpisodic, ogImage });

export const metadata: Metadata = {
  ...meta,
  twitter: { ...meta.twitter, images: ogImage ? [ogImage] : undefined },
};

export default function FilmEpisodicProductionPage() {
  const structuredData = [
    buildServiceJsonLd("filmEpisodic"),
    buildServiceBreadcrumbJsonLd("filmEpisodic"),
  ];

  return (
    <article className="section-padding pt-[calc(7rem+env(safe-area-inset-top,0px))] md:pt-[calc(9rem+env(safe-area-inset-top,0px))]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-content">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-12">
          <div className="[container-type:inline-size]">
            <Link href="/services#film-episodic" className="link-arrow text-caption -mt-3 mb-1 min-h-11">
              <span aria-hidden="true">←</span> Services
            </Link>
            <h1 className="font-display text-[clamp(1.5rem,10.8cqw,3.75rem)] leading-[1.05] tracking-[0.035em] uppercase">
              <span className="block">Film &amp; Episodic</span>{" "}
              <span className="block">Production</span>{" "}
              <span className="block">in Los Angeles</span>
            </h1>
            <p className="mt-7 max-w-[28rem] text-base leading-relaxed text-[#b5b5b5] xl:text-lg">
              23 Films produces features, short films and scripted series in
              Los Angeles. We work with directors and producers to break down
              the script, assemble the crew and shape the final cut.
            </p>
            <Link href="/contact" className="link-arrow text-nav mt-6 min-h-11">
              Discuss Your Script <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ServiceFilm from="film-episodic" film={featured} priority stackedCaption />
        </div>

        <section className="mt-16 md:mt-24" aria-labelledby="shorts">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h2 id="shorts" className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
              Selected Shorts
            </h2>
            <Link href="/work" className="link-arrow text-nav min-h-11">
              All Work <span aria-hidden="true">→</span>
            </Link>
          </div>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
            {shorts.map((film) => (
              <ServiceFilm from="film-episodic"
                key={film.slug}
                film={film}
                stackedCaption
                sizes="(min-width: 1536px) 464px, (min-width: 1024px) 33vw, 100vw"
              />
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="feature">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <h2 id="feature" className="text-display text-3xl text-balance md:text-4xl xl:text-[2.625rem]">
              Inside Beauty of Poverty
            </h2>
            <p className="text-sm text-[#b5b5b5] md:text-base">
              Directed by Denys Kurta and Oleh Zborovskyi
            </p>
          </div>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
            {scenes.map(({ src, alt, title, copy }) => (
              <figure key={title}>
                {src && (
                  <div className="relative aspect-[2.22]">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      sizes="(min-width: 1536px) 708px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <figcaption className="mt-5">
                  <h3 className="text-display text-xl lg:text-2xl">{title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-[#b5b5b5]">{copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="series">
          <h2 id="series" className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
            Series Production
          </h2>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-9 lg:grid-cols-3 lg:gap-6">
            {series.map(({ title, copy }) => (
              <div key={title}>
                <h3 className="text-display text-xl lg:text-2xl">{title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-[#b5b5b5]">{copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-border pt-14 md:mt-28 md:pt-20">
          <h2 className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
            Send Your Script
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-[#b5b5b5]">
            A logline and a few pages are enough to start. Tell us the format,
            your budget range and when you’d like to shoot. For a series,
            include the episode count and running time.
          </p>
          <a
            className="link-arrow mt-5 min-h-11 text-lg"
            href={`mailto:${siteConfig.email}?subject=Film%20%26%20Episodic%20Production`}
          >
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </article>
  );
}
