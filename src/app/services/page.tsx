import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { additionalServices, services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { getProjectBySlug } from "@/lib/projects";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import ServicesAccordion from "./ServicesAccordion";
import styles from "./services-index.module.css";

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
  return (
    <article className={styles.page} aria-labelledby="services-heading">
      <div className={styles.intro}>
        <h1 id="services-heading">Services</h1>
        <p>
          We produce commercials, music videos and films in Los Angeles, from
          the first treatment to the final cut.
        </p>
      </div>

      <ServicesAccordion>
        {services.map((service, index) => {
          const project = getProjectBySlug(service.projectSlug);
          const caption = service.projectCaption ?? project?.title;

          return (
            <details
              key={service.projectSlug}
              className={styles.service}
              name="production-services"
              open={index === 0}
            >
              <summary>
                <h2>
                  <span aria-hidden="true" className={styles.num}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{service.title}</span>
                  <span aria-hidden="true" className={styles.indicator} />
                </h2>
              </summary>
              <div className={styles.content}>
                <div className={styles.blurb}>
                  <p>{service.description}</p>
                  <div className={styles.actions}>
                    {service.detailHref && service.detailLabel && (
                      <Link
                        className={styles.deep}
                        href={service.detailHref}
                      >
                        {service.detailLabel} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                    <Link href="/contact">
                      Start a project <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
                {project && (
                  <figure>
                    <div className={styles.frame}>
                      <Image
                        fill
                        src={project.thumbnail}
                        alt={service.imageAlt}
                        sizes="(max-width: 740px) 90vw, (min-width: 1555px) 626px, 42vw"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    </div>
                    <figcaption>
                      <span>{caption}</span>
                      <Link
                        href={`/work/${project.slug}`}
                        aria-label={`View project — ${caption}`}
                      >
                        View project <span aria-hidden="true">↗</span>
                      </Link>
                    </figcaption>
                  </figure>
                )}
              </div>
            </details>
          );
        })}
      </ServicesAccordion>

      <section className={styles.process}>
        <h2>
          Concept <span>/</span> Production <span>/</span> Post
        </h2>
        <div className={styles.columns}>
          <p>
            We start with your brief and references, then agree on a treatment,
            budget and schedule.
          </p>
          <p>
            We bring the crew together and shoot at our North Hollywood studio
            or on location.
          </p>
          <p>
            We edit the film, finish color and sound, and deliver the cuts in
            the formats you need.
          </p>
        </div>
      </section>

      <section className={styles.also}>
        <h2>Additional services</h2>
        <div>
          {additionalServices.map(({ title, href }) =>
            href ? (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer">
                {title} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span key={title}>{title}</span>
            ),
          )}
        </div>
      </section>

      <section className={styles.final}>
        <h2>
          <Link href="/contact">
            Start a project <span aria-hidden="true">→</span>
          </Link>
        </h2>
        <div>
          <p>Tell us what you’re making and when you need it.</p>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </section>
    </article>
  );
}
