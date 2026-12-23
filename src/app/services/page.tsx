import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { additionalServices, services } from "@/data/services";
import { ContactCta } from "@/components/ContactCta";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { getProjectBySlug } from "@/lib/projects";
import { createPageMetadata, pageSeo } from "@/lib/seo";

const servicesMetadata = createPageMetadata(pageSeo.services);

export const metadata: Metadata = {
  ...servicesMetadata,
  openGraph: {
    ...servicesMetadata.openGraph,
    title: pageSeo.services.title,
    description: pageSeo.services.description,
    url: "https://23films.studio/services",
    images: [
      {
        url: "/hero/og.jpg",
        width: 1920,
        height: 1080,
        alt: "23 Films video production services in Los Angeles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageSeo.services.title,
    description: pageSeo.services.description,
    images: ["/hero/og.jpg"],
  },
};

export default function ServicesPage() {
  const serviceProjects = services.map((service) => ({
    service,
    project: getProjectBySlug(service.projectSlug),
  }));

  return (
    <>
      <section className="section-padding pt-[calc(8rem+env(safe-area-inset-top,0px))] md:pt-[calc(10rem+env(safe-area-inset-top,0px))]">
        <div className="max-content">
          <ScrollReveal>
            <p className="text-caption mb-4">What we do</p>
            <h1 className="font-display text-4xl text-display text-text md:text-6xl">
              Services
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-text-muted">
              23 Films is an independent, full-service production company based
              in Los Angeles. We produce commercials, brand campaigns, music
              videos, films and original series, from creative development to
              final delivery.
            </p>
          </ScrollReveal>

          <LineReveal className="my-16" />

          <div className="grid grid-cols-1 gap-x-0.5 gap-y-8 md:grid-cols-2 md:gap-y-12">
            {serviceProjects.map(({ service, project }, index) => {
              if (!project) return null;

              return (
                <ScrollReveal
                  key={service.title}
                  delay={(index % 2) * 100}
                  className="h-full"
                >
                  <article className="flex h-full flex-col">
                    <Link href={`/work/${project.slug}`} className="group block">
                      <div className="relative aspect-video overflow-hidden bg-bg-elevated">
                        <Image
                          src={project.thumbnail}
                          alt={service.imageAlt}
                          fill
                          className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-overlay opacity-0 transition-opacity duration-[600ms] group-hover:opacity-100" />
                      </div>
                    </Link>
                    <h2 className="mt-4 font-display text-xl text-display text-text md:text-2xl">
                      {service.title}
                    </h2>
                    <p className="mt-[10px] max-w-md text-base leading-relaxed text-text-muted">
                      {service.description}
                    </p>
                    <div className="mt-auto flex flex-col items-start gap-3 pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex text-nav link-arrow text-text"
                      >
                        View project →
                      </Link>
                      {service.detailHref && service.detailLabel ? (
                        <Link
                          href={service.detailHref}
                          className="inline-flex text-nav link-arrow text-text"
                        >
                          {service.detailLabel}
                        </Link>
                      ) : null}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-20 md:mt-28">
            <ScrollReveal>
              <h2 className="font-display text-3xl text-display text-text md:text-5xl">
                Additional Services
              </h2>
            </ScrollReveal>

            <LineReveal className="my-12" />

            <div className="grid gap-0 md:grid-cols-2">
              {additionalServices.map((service, index) => (
                <ScrollReveal key={service.title} delay={(index % 2) * 100}>
                  <div className="border-b border-border py-10 pr-0 md:pr-12">
                    <h3 className="font-display text-xl text-display text-text md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-text-muted">
                      {service.description}
                    </p>
                    {service.href && service.linkLabel ? (
                      <a
                        href={service.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex text-nav link-arrow text-text"
                      >
                        {service.linkLabel}
                      </a>
                    ) : null}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
