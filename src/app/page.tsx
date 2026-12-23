import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { siteConfig as studio, trustedClients } from "@/data/site";
import { vimeoPublications } from "@/data/vimeo-metadata";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import { HomeNav, HomeServices, ProjectBrief, ProjectButton } from "./HomeControls";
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
    "aventador",
    "Lamborghini Aventador",
    "Automotive",
    "White Lamborghini on the open road under a stormy sky",
  ],
  [
    "morten-artbat-hollow",
    "hollow",
    "MORTEN & ARTBAT — Hollow",
    "Music video",
    "A couple in a shopping cart in a bookshop",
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
    "beauty",
    "Beauty of Poverty",
    "Feature film",
    "A woman in a red dress floats in the water",
  ],
] as const;

function SelectedWork() {
  return (
    <section id="work" className={s.work} aria-labelledby="workTitle">
      <h2 className="sr-only" id="workTitle">
        Selected Work
      </h2>
      <div className={s.gallery}>
        {selected.map(([slug, image, title, type, alt], index) => (
          <Link className={s.project} href={`/work/${slug}`} key={slug} prefetch={false}>
            <div className={s.crop}>
              <Image
                src={`/home/${image}.webp`}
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
      </div>
    </section>
  );
}

function ContactDetails() {
  return (
    <>
      <a href={`mailto:${studio.email}`}>{studio.email}</a>
      {studio.phones.map((phone, i) => (
        <a key={phone} href={`tel:${studio.phoneLinks[i]}`}>
          {phone}
        </a>
      ))}
      <ProjectButton />
    </>
  );
}

function HomeFooter() {
  const { address, social } = studio;
  return (
    <footer className={s.ruled}>
      <div className={s.wrap}>
        <div className={s.footerGrid}>
          <div className={s.brand}>
            <a href="#home" aria-label="23 Films home">
              <Image src="/logo.png" width={42} height={41} alt={studio.name} unoptimized />
            </a>
            <p className={s.kicker}>{studio.tagline}</p>
            <p>{studio.footerNote}</p>
          </div>
          <div>
            <p className={s.kicker}>Explore</p>
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <p className={s.kicker}>Contact</p>
            <ContactDetails />
          </div>
          <div>
            <p className={s.kicker}>Studio</p>
            <a href={studio.studioRentalUrl} target="_blank" rel="noopener noreferrer">
              Studio Rental
            </a>
            <address>
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </address>
          </div>
        </div>
        <div className={`${s.bottom} ${s.ruled}`}>
          <small>
            © {new Date().getFullYear()} {studio.legalName}
          </small>
          <div>
            {Object.entries(social).map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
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
      <HomeNav />
      <main>
        <Hero vimeoId={vimeoId} slug={slug} duration={duration} />
        <div className={s.wrap}>
          <SelectedWork />
          <HomeServices />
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
      </main>
      <HomeFooter />
      <ProjectBrief />
    </div>
  );
}
