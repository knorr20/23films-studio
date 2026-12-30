import { originalCovers } from "@/data/original-covers";
import { getProjectBySlug } from "@/lib/projects";
import type { Metadata } from "next";
import { ProjectCover } from "@/components/ProjectCover";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { trustedClients } from "@/data/site";
import { vimeoPublications } from "@/data/vimeo-metadata";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import { ContactDetails } from "@/components/Footer";
import s from "./home.module.css";

export const metadata: Metadata = createPageMetadata(pageSeo.home);

const selected = [
  [
    "lucent-ziaire-williams",
    "ziaire",
    "LUCENT — Ziaire Williams",
    "Campaign",
    "Ziaire Williams holding a basketball in a denim jacket for LUCENT",
  ],
  [
    "lamborghini-aventador",
    null,
    "Lamborghini Aventador",
    "Automotive",
    "White Lamborghini on the open road under a stormy sky",
  ],
  [
    "morten-artbat-hollow",
    null,
    "MORTEN & ARTBAT — Hollow",
    "Music video",
    "A couple embracing under a pink and blue sky",
  ],
  [
    "sam-asghari-forge",
    "forge",
    "Forge — Sam Asghari",
    "Commercial",
    "Sam Asghari training in boxing gloves",
  ],
  [
    "estate-in-palma-de-mallorca-spain",
    "mallorca",
    "Engel & Völkers — Mallorca",
    "Real estate",
    "A hillside villa in Mallorca viewed from above",
  ],
  [
    "sandy-aouad-beauty-of-poverty",
    null,
    "Beauty of Poverty",
    "Feature film",
    originalCovers.beautyOfPoverty.alt,
  ],
] as const;

function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} className={s.work} aria-labelledby="workTitle">
      <h2 className="sr-only" id="workTitle">
        Selected Work
      </h2>
      <div className={s.gallery}>
        {selected.map(([slug, image, title, type, alt], index) => (
          <Link className={s.project} href={`/work/${slug}?from=selected`} id={`selected-${slug}`} key={slug} prefetch={false}>
            <div className={s.crop}>
              <ProjectCover
                src={image ? `/home/${image}.webp` : getProjectBySlug(slug)!.thumbnail}
                sizes="(max-width: 680px) 90vw, (max-width: 1100px) 45vw, (min-width: 1790px) 540px, 31vw"
                alt={alt}
                fill
                unoptimized
                loading={index < 3 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
            <div className={s.caption}>
              <h3>{title}</h3>
              <p>{type}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className={s.allLink}>
        <Link className={s.under} href="/work">
          View all work
        </Link>
        <Link className={s.under} href="/services">Explore our services</Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  const slug = "showreel-2027";
  const { durationSeconds, vimeoId } = vimeoPublications[slug];
  const duration = [Math.floor(durationSeconds / 60), durationSeconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

  return (
    <div className={s.site}>
        <Hero vimeoId={vimeoId} slug={slug} duration={duration} />
        <div className={s.wrap}>
          <SelectedWork />
          <section className={`${s.ruled} ${s.clients}`} aria-labelledby="clientTitle">
            <h2 className={s.kicker} id="clientTitle">
              Selected Clients
            </h2>
            <ul>
              {trustedClients.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>
          <section className={`${s.ruled} ${s.contact}`} id="contact" aria-labelledby="ctaTitle">
            <div>
              <p className={s.kicker}>Get in touch</p>
              <h2 id="ctaTitle">Let’s Create Together</h2>
            </div>
            <div className={s.details}>
              <ContactDetails />
            </div>
          </section>
        </div>
    </div>
  );
}
