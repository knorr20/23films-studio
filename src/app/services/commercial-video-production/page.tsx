import { originalCovers } from "@/data/original-covers";
import type { Metadata } from "next";
import { ServiceFilm } from "../ServiceFilm";
import Link from "next/link";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import {
  buildCommercialBreadcrumbJsonLd,
  buildCommercialServiceJsonLd,
  createPageMetadata,
  pageSeo,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  ...pageSeo.commercial,
  ogImage: "/work/lucent-ziaire-williams.webp",
});

const mutedText = "text-[#A8A8A8]";

const processSteps = [
  {
    title: "The Brief",
    text: "Bring us an idea or an agency script. We develop a visual treatment and plan the shots around where the film will run. A vertical ad needs different framing from a widescreen spot.",
  },
  {
    title: "The Shoot",
    text: "We build the crew around the concept and shoot at our North Hollywood studio or on location across Los Angeles. If you need campaign photography, we plan time for stills on the same set.",
  },
  {
    title: "The Edit",
    text: "We edit the main film and create shorter cuts for each platform. We handle color grading, sound mixing and final delivery in the formats required for your campaign.",
  },
] as const;

export default function CommercialVideoProductionPage() {
  const structuredData = [
    buildCommercialServiceJsonLd(),
    buildCommercialBreadcrumbJsonLd(),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="section-padding pt-[calc(7rem+env(safe-area-inset-top,0px))] md:pt-[calc(9rem+env(safe-area-inset-top,0px))]">
        <div className="max-content">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-12">
            <div className="[container-type:inline-size]">
              <Link href="/services#commercial" className="link-arrow text-caption -mt-3 mb-1 min-h-11">
                <span aria-hidden="true">←</span> Services
              </Link>
              <h1 className="font-display text-[clamp(1.5rem,9.45cqw,3.75rem)] leading-[1.05] tracking-[0.035em] uppercase">
                <span className="block">Commercial</span>{" "}
                <span className="block">Video Production</span>{" "}
                <span className="block">in Los Angeles</span>
              </h1>
              <p className={`mt-8 max-w-xl text-base leading-relaxed ${mutedText}`}>
                23 Films produces commercials and brand films for agencies and
                in-house teams. Our directors and producers work with you from
                the first treatment to the final cut.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-11 items-center text-nav link-arrow text-text"
              >
                Start a Project →
              </Link>
            </div>
            <ServiceFilm from="commercial" priority stackedCaption film={{
              slug: "lucent-ziaire-williams", title: "LUCENT", credit: "Ziaire Williams",
              alt: "Ziaire Williams in silhouette beside a basketball in the LUCENT campaign"
            }} />
          </div>

          <div className="mt-20 md:mt-28">
            <ScrollReveal>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                Selected Commercials
              </h2>
            </ScrollReveal>

            <LineReveal className="my-12" />

            <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-9">
              <ServiceFilm from="commercial" stackedCaption film={{
                slug: "lamborghini-aventador", title: "Lamborghini Aventador", credit: "RR Auto-Group",
                alt: "A white Lamborghini Aventador on a winding road under storm clouds."
              }} />
              <ServiceFilm from="commercial" stackedCaption film={{
                slug: "sam-asghari-forge", title: "Forge", credit: "Sam Asghari",
                alt: originalCovers.forge.alt
              }} />
            </div>

            <ScrollReveal>
              <div className="mt-12">
                <Link href="/work" className="text-nav link-arrow text-text">
                  All Work →
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-20 md:mt-28">
            <ScrollReveal>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                From Brief to Delivery
              </h2>
            </ScrollReveal>

            <LineReveal className="my-12" />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
              {processSteps.map((step, index) => (
                <ScrollReveal key={step.title} delay={index * 100}>
                  <h3 className="font-display text-xl text-display text-text md:text-2xl">
                    {step.title}
                  </h3>
                  <p className={`mt-4 text-base leading-relaxed ${mutedText}`}>
                    {step.text}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding !pt-[72px] pb-20 md:!pt-[86px] md:pb-[120px]">
        <div className="max-content">
          <div className="max-w-2xl">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center font-display text-3xl text-display text-text md:text-5xl"
            >
              Start a Project →
            </Link>
            <p className={`mt-8 text-base leading-relaxed ${mutedText}`}>
              For an estimate, send your brief, launch date, budget range and
              the formats you need. A few lines are enough to start.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-flex text-lg text-text transition-opacity hover:opacity-70"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
