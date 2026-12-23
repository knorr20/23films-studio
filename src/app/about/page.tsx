import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(pageSeo.about);

const foundersPhotoSrc = "/images/founders.webp";

function hasFoundersPhoto() {
  return fs.existsSync(
    path.join(process.cwd(), "public", "images", "founders.webp"),
  );
}

const aboutLinkClassName =
  "text-text-muted transition-colors duration-300 hover:text-text";

const founders = [
  {
    name: "Denys Lysykh",
    role: "Co-Founder",
    title: "Producer",
  },
  {
    name: "Denys Kurta",
    role: "Co-Founder",
    title: "Director & Cinematographer",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-padding pt-[calc(8rem+env(safe-area-inset-top,0px))] md:pt-[calc(10rem+env(safe-area-inset-top,0px))]">
        <div className="max-content">
          <ScrollReveal>
            <p className="text-caption mb-4">Who we are</p>
            <h1 className="font-display text-4xl text-display text-text md:text-6xl">
              23 Films
            </h1>
          </ScrollReveal>

          <LineReveal className="my-16" />

          <div className="max-w-2xl space-y-8">
            <ScrollReveal>
              <p className="text-base leading-relaxed text-text-muted">
                Founded in 2023, 23 Films is an independent production company
                based in Los Angeles, California. We create commercials, music
                videos, brand campaigns and narrative films.
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <p className="text-base leading-relaxed text-text-muted">
                Our work includes collaborations with{" "}
                <Link
                  href="/work/morten-artbat-hollow"
                  className={aboutLinkClassName}
                >
                  ARTBAT
                </Link>
                , LUCENT and LEVEL BLACK, as well as the feature film{" "}
                <Link
                  href="/work/sandy-aouad-beauty-of-poverty"
                  className={aboutLinkClassName}
                >
                  Beauty of Poverty
                </Link>
                , which premiered in Cannes in May 2025.
              </p>
            </ScrollReveal>
            <ScrollReveal>
              <p className="text-base leading-relaxed text-text-muted">
                We bring directors, cinematographers, producers and artists
                together around each project, from the first creative
                conversation to the final cut.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-20 md:mt-28">
            <ScrollReveal>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                Founders
              </h2>
            </ScrollReveal>

            <LineReveal className="my-12" />

            {hasFoundersPhoto() ? (
              <ScrollReveal>
                <div className="mb-12 md:mb-16">
                  <Image
                    src={foundersPhotoSrc}
                    alt="Denys Lysykh and Denys Kurta, founders of 23 Films"
                    width={1024}
                    height={576}
                    className="h-auto w-full"
                    sizes="(max-width: 1440px) 100vw, 1440px"
                  />
                </div>
              </ScrollReveal>
            ) : null}

            <div className="grid grid-cols-1 min-[370px]:grid-cols-2 gap-6 md:gap-16">
              {founders.map((founder, index) => (
                <ScrollReveal key={founder.name} delay={index * 100}>
                  <div>
                    <h3 className="font-display text-xl text-display text-text md:text-2xl">
                      {founder.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-text-muted">
                      {founder.role}
                    </p>
                    <p className="mt-1 text-base leading-relaxed text-text-muted">
                      {founder.title}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="mt-20 md:mt-28">
            <ScrollReveal>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                Our Studio
              </h2>
            </ScrollReveal>

            <LineReveal className="my-12" />

            <div className="max-w-2xl space-y-8">
              <ScrollReveal>
                <p className="text-base leading-relaxed text-text-muted">
                  Our own production studio in North Hollywood gives us the
                  space to build sets, experiment with lighting and develop the
                  visual language of each project.
                </p>
              </ScrollReveal>
              <ScrollReveal>
                <p className="text-base leading-relaxed text-text-muted">
                  The studio is also available for independent productions,
                  photography and podcast recording.
                </p>
              </ScrollReveal>
              <ScrollReveal>
                <a
                  href="https://23photostudio.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-nav link-arrow text-text"
                >
                  Explore studio →
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
