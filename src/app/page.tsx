import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { TrustedClients } from "@/components/TrustedClients";
import { ContactCta } from "@/components/ContactCta";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { getProjectBySlug } from "@/lib/projects";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import type { Project } from "@/data/projects";

export const metadata: Metadata = createPageMetadata(pageSeo.home);

const HOME_SELECTED_SLUGS = [
  "lamborghini-aventador",
  "lucent-out-to-sea",
  "morten-artbat-hollow",
  "estate-in-palma-de-mallorca-spain",
  "who-i-am",
  "sandy-aouad-beauty-of-poverty",
] as const;

export default function HomePage() {
  const projects = HOME_SELECTED_SLUGS.map((slug) => getProjectBySlug(slug)).filter(
    (project): project is Project => Boolean(project),
  );

  return (
    <>
      <Hero />

      <section className="section-padding !pb-0">
        <div className="max-content">
          <ScrollReveal>
            <div className="mb-12">
              <p className="text-caption mb-4">Portfolio</p>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                Selected Work
              </h2>
            </div>
          </ScrollReveal>
          <LineReveal className="mb-12" />
          <ProjectGrid
            projects={projects}
            className="gap-x-0.5 gap-y-6 md:gap-y-8"
          />
          <ScrollReveal>
            <div className="mt-12">
              <Link href="/work" className="text-nav link-arrow text-text">
                View all work →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <TrustedClients />
      <ContactCta />
    </>
  );
}
