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
  slug: "lucent-ziaire-williams",
  title: "LUCENT",
  credit: "Ziaire Williams",
  alt: "Ziaire Williams in silhouette beside a basketball in the LUCENT campaign.",
};

const campaigns = [
  {
    slug: "lucent-show-up",
    title: "Show Up",
    credit: "LUCENT",
    alt: "Three models in sunglasses face the camera in Show Up for LUCENT.",
  },
  {
    slug: "sam-asghari-forge",
    title: "Forge",
    credit: "Sam Asghari",
    alt: originalCovers.forge.alt,
  },
];

const stills = getProjectBySlug(featured.slug)?.stills;
const frames = [
  {
    src: stills?.[0],
    alt: "Ziaire Williams seated with a basketball, one shoe close to the lens.",
    title: "The athlete",
    copy: "We filmed Ziaire from below, with one foot close to the lens. Even seated, he fills the frame.",
  },
  {
    src: stills?.[1],
    alt: "A hand adjusts pinstriped trousers over a burgundy boot.",
    title: "The styling",
    copy: "A small adjustment to a trouser cuff draws the eye to the pinstripes and the shape of the boot.",
  },
  {
    src: stills?.[3],
    alt: "A black snake coils around a basketball bearing the LUCENT name.",
    title: "The product",
    copy: "The basketball gets a portrait of its own. A black snake wraps around the ball and leaves the LUCENT name in view.",
  },
];

const ogImage = frames[0].src;
const meta = createPageMetadata({ ...pageSeo.fashionSports, ogImage });

export const metadata: Metadata = {
  ...meta,
  twitter: { ...meta.twitter, images: ogImage ? [ogImage] : undefined },
};

export default function FashionSportsCampaignPage() {
  const structuredData = [
    buildServiceJsonLd("fashionSports"),
    buildServiceBreadcrumbJsonLd("fashionSports"),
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
            <Link href="/services#fashion-sports" className="link-arrow text-caption -mt-3 mb-1 min-h-11">
              <span aria-hidden="true">←</span> Services
            </Link>
            <h1 className="font-display text-[clamp(1.5rem,9.7cqw,3.5rem)] leading-[1.06] tracking-[0.035em] uppercase sm:text-[clamp(2rem,7.65cqw,3.75rem)]">
              <span className="block">Fashion &amp; Sports</span>{" "}
              <span className="block">Campaign Production</span>{" "}
              <span className="block">in Los Angeles</span>
            </h1>
            <p className="mt-7 max-w-[28rem] text-base leading-relaxed text-[#b5b5b5] xl:text-lg">
              23 Films produces campaigns for fashion labels and sports brands.
              We photograph and film each look at our North Hollywood studio
              or on location across Los Angeles.
            </p>
            <Link href="/contact" className="link-arrow text-nav mt-6 min-h-11">
              Start a Campaign <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ServiceFilm from="fashion-sports" film={featured} priority />
        </div>

        <section className="mt-16 md:mt-24" aria-labelledby="campaigns">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h2 id="campaigns" className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
              Selected Campaigns
            </h2>
            <Link href="/work" className="link-arrow text-nav min-h-11">
              All Work <span aria-hidden="true">→</span>
            </Link>
          </div>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-9">
            {campaigns.map((film) => (
              <ServiceFilm from="fashion-sports" key={film.slug} film={film} />
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="details">
          <h2 id="details" className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
            LUCENT in Detail
          </h2>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-x-9">
            {frames.map(({ src, alt, title, copy }) => (
              <figure key={title}>
                {src && (
                  <Image
                    src={src}
                    alt={alt}
                    width={1920}
                    height={1080}
                    sizes="(min-width: 1536px) 456px, (min-width: 768px) 33vw, 100vw"
                    className="h-auto w-full"
                  />
                )}
                <figcaption className="mt-5">
                  <h3 className="text-display text-xl lg:text-2xl">{title}</h3>
                  <p className="mt-3 leading-relaxed text-[#b5b5b5]">{copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-border pt-14 md:mt-28 md:pt-20">
          <h2 className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
            Send Your Brief
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-[#b5b5b5]">
            Tell us what you’re launching, how many looks you have and when
            the campaign goes live. Include a budget range and the formats
            you need, from a full film to vertical edits and stills.
          </p>
          <a
            className="link-arrow mt-5 min-h-11 text-lg"
            href={`mailto:${siteConfig.email}?subject=Fashion%20%26%20Sports%20Campaign`}
          >
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </article>
  );
}
