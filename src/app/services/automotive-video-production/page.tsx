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
  slug: "porsche-gt3",
  title: "Porsche GT3",
  credit: "Automotive film",
  alt: "A blue Porsche GT3 on a city street, photographed from a low front angle.",
};

const selected = [
  {
    slug: "lamborghini-aventador",
    title: "Lamborghini Aventador",
    credit: "RR Auto-Group",
    alt: "A white Lamborghini Aventador on a winding road under storm clouds.",
    copy: "We framed the Aventador low against the sky. From high above the winding road, the same car nearly disappears into the hills.",
  },
  {
    slug: "aston-martin-vantage-v12",
    title: "Aston Martin Vantage V12",
    credit: "Automotive film",
    alt: "A red taillight traces the rear of an Aston Martin Vantage V12.",
    copy: "A single red taillight traces the shape of the Vantage. On the road, a low front angle shows how wide the car sits.",
  },
  {
    slug: "new-video-for-upholstery-inc",
    title: "New Life Upholstery",
    credit: "Brand film",
    alt: "An upholsterer at a sewing machine, seen through the workshop window.",
    copy: "For New Life, we paired close shots of the upholsterer at work with night driving footage of an Audi R8.",
  },
];

const gt3 = getProjectBySlug(featured.slug);
const shots = [
  {
    src: gt3?.stills?.[3],
    alt: "A bend in a mountain road seen from above the trees.",
    title: "The road",
    copy: "From above, you can see where the road bends and where the car will come into view. We look for that moment when we scout a route.",
  },
  {
    src: gt3?.stills?.[1],
    alt: "The driver’s hand on the gear lever inside the GT3.",
    title: "The shift",
    copy: "A hand on the gear lever brings us inside the car. The change in engine note gives us a place to cut back outside.",
  },
  {
    src: gt3?.stills?.[4],
    alt: "The blue GT3 in profile against a blurred rock face.",
    title: "The pass",
    copy: "We follow the GT3 from the side. The car holds steady in the frame while the rock face blurs behind it.",
  },
];

const ogImage = gt3?.thumbnail;
const meta = createPageMetadata({ ...pageSeo.automotive, ogImage });
export const metadata: Metadata = {
  ...meta,
  twitter: { ...meta.twitter, images: ogImage ? [ogImage] : undefined },
};

export default function AutomotiveVideoProductionPage() {
  const structuredData = [
    buildServiceJsonLd("automotive"),
    buildServiceBreadcrumbJsonLd("automotive"),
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
            <Link href="/services#automotive" className="link-arrow text-caption -mt-3 mb-1 min-h-11">
              <span aria-hidden="true">←</span> Services
            </Link>
            <h1 className="font-display text-[clamp(1.5rem,9.45cqw,3.75rem)] leading-[1.05] tracking-[0.035em] uppercase">
              <span className="block">Automotive</span>{" "}
              <span className="block">Video Production</span>{" "}
              <span className="block">in Los Angeles</span>
            </h1>
            <p className="mt-7 max-w-[28rem] text-base leading-relaxed text-[#b5b5b5] xl:text-lg">
              23 Films produces car commercials and launch films for brands,
              agencies and dealerships. We scout locations across Los Angeles,
              plan the driving shots and cut the film for your website and social channels.
            </p>
            <Link href="/contact" className="link-arrow text-nav mt-6 min-h-11">
              Plan a Shoot <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ServiceFilm from="automotive" film={featured} priority stackedCaption />
        </div>

        <section className="mt-16 md:mt-24" aria-labelledby="films">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h2 id="films" className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
              Selected Films
            </h2>
            <Link href="/work" className="link-arrow text-nav min-h-11">
              All Work <span aria-hidden="true">→</span>
            </Link>
          </div>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-11 lg:grid-cols-3 lg:gap-6">
            {selected.map((film) => (
              <div key={film.slug}>
                <ServiceFilm from="automotive"
                  film={film}
                  stackedCaption
                  sizes="(min-width: 1536px) 464px, (min-width: 1024px) 33vw, 100vw"
                />
                <p className="mt-3 max-w-[42ch] leading-relaxed text-[#b5b5b5]">
                  {film.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="shots">
          <h2 id="shots" className="text-display text-3xl md:text-4xl xl:text-[2.625rem]">
            Porsche GT3, Shot by Shot
          </h2>
          <LineReveal className="my-6 md:my-9" />
          <div className="grid gap-y-10 md:grid-cols-2 md:gap-x-6 md:gap-y-12">
            {shots.map(({ src, alt, title, copy }, index) => (
              <figure key={title} className="md:first:col-span-2">
                {src && (
                  <div className="relative aspect-[2.42]">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      className="object-cover"
                      sizes={index === 0
                        ? "(min-width: 1536px) 1440px, 100vw"
                        : "(min-width: 1536px) 708px, (min-width: 768px) 50vw, 100vw"}
                    />
                  </div>
                )}
                <figcaption className={index === 0
                  ? "mt-5 grid items-baseline gap-3 md:grid-cols-2 md:gap-6"
                  : "mt-5 grid gap-3"}
                >
                  <h3 className="text-display text-xl lg:text-2xl">{title}</h3>
                  <p className="max-w-xl leading-relaxed text-[#b5b5b5]">{copy}</p>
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
            Tell us which car you’re filming, when it’s available and where
            the film will run. Include a budget range and any references so
            we can suggest a location, crew and shooting schedule.
          </p>
          <a
            className="link-arrow mt-5 min-h-11 text-lg"
            href={`mailto:${siteConfig.email}?subject=Automotive%20Video%20Production`}
          >
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>
    </article>
  );
}
