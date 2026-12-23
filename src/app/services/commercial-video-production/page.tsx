import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import { getProjectBySlug } from "@/lib/projects";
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
  const featured = getProjectBySlug("lucent-ziaire-williams");
  const lamborghini = getProjectBySlug("lamborghini-aventador");
  const forge = getProjectBySlug("sam-asghari-forge");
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

      <section className="section-padding pt-[calc(8rem+env(safe-area-inset-top,0px))] md:pt-[calc(10rem+env(safe-area-inset-top,0px))]">
        <div className="max-content">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <ScrollReveal>
              <p className="text-caption mb-4">Services</p>
              <h1 className="font-display text-4xl text-display text-text md:text-5xl xl:text-6xl">
                Commercial
                <br />
                <span className="md:whitespace-nowrap">
                  Video{" "}
                  <br className="md:hidden" />
                  Production
                </span>
                <br />
                in Los Angeles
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
            </ScrollReveal>

            {featured ? (
              <ScrollReveal delay={100}>
                <Link
                  href="/work/lucent-ziaire-williams"
                  className="group block"
                >
                  <div className="relative aspect-video overflow-hidden bg-bg-elevated">
                    <Image
                      src={featured.thumbnail}
                      alt="Ziaire Williams in silhouette beside a basketball in the LUCENT campaign"
                      fill
                      priority
                      className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-overlay opacity-0 transition-opacity duration-[600ms] group-hover:opacity-100" />
                  </div>
                  <p className="mt-4 font-display text-xl text-display text-text md:text-2xl">
                    LUCENT — Ziaire Williams
                  </p>
                  <span className="mt-3 inline-flex text-nav link-arrow text-text">
                    View project →
                  </span>
                </Link>
              </ScrollReveal>
            ) : null}
          </div>

          <div className="mt-20 md:mt-28">
            <ScrollReveal>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                Selected Commercials
              </h2>
            </ScrollReveal>

            <LineReveal className="my-12" />

            <div className="grid grid-cols-1 gap-x-0.5 gap-y-8 md:grid-cols-2 md:gap-y-12">
              {lamborghini ? (
                <ScrollReveal>
                  <Link href="/work/lamborghini-aventador" className="group block">
                    <div className="relative aspect-video overflow-hidden bg-bg-elevated">
                      <Image
                        src={lamborghini.thumbnail}
                        alt="White Lamborghini Aventador parked on a coastal road beneath a dark, cloudy sky"
                        fill
                        className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-overlay opacity-0 transition-opacity duration-[600ms] group-hover:opacity-100" />
                    </div>
                    <p className="mt-4 font-display text-xl text-display text-text md:text-2xl">
                      Lamborghini Aventador — RR Auto-Group
                    </p>
                  </Link>
                </ScrollReveal>
              ) : null}

              {forge ? (
                <ScrollReveal delay={100}>
                  <Link href="/work/sam-asghari-forge" className="group block">
                    <div className="relative aspect-video overflow-hidden bg-bg-elevated">
                      <Image
                        src={forge.thumbnail}
                        alt="Sam Asghari in a boxing stance, wearing black gloves with white trim"
                        fill
                        className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-overlay opacity-0 transition-opacity duration-[600ms] group-hover:opacity-100" />
                    </div>
                    <p className="mt-4 font-display text-xl text-display text-text md:text-2xl">
                      Forge — Sam Asghari
                    </p>
                  </Link>
                </ScrollReveal>
              ) : null}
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
