import { getProjectsByCategory } from "@/lib/projects";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { trustedClients } from "@/data/site";
import { vimeoPublications } from "@/data/vimeo-metadata";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import { ContactDetails } from "@/components/Footer";
import s from "./home.module.css";

export const metadata: Metadata = createPageMetadata(pageSeo.home);

function SelectedWork() {
  const selected = getProjectsByCategory("all").slice(0, 9);

  return (
    <section id="work" tabIndex={-1} className={s.work} aria-labelledby="workTitle">
      <h2 className="sr-only" id="workTitle">
        Selected Work
      </h2>
      <div className={s.gallery}>
        {selected.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} from="selected" />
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
