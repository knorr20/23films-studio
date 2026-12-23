import Image from "next/image";
import Link from "next/link";
import { siteConfig as studio } from "@/data/site";
import s from "@/app/home.module.css";

export function ContactDetails() {
  return (
    <>
      <a href={`mailto:${studio.email}`}>{studio.email}</a>
      {studio.phones.map((phone, i) => (
        <a key={phone} href={`tel:${studio.phoneLinks[i]}`}>
          {phone}
        </a>
      ))}
      <Link className={s.under} href="/contact">Start a project</Link>
    </>
  );
}

export function Footer() {
  const { address, social } = studio;
  return (
    <footer className={`${s.site} ${s.ruled}`}>
      <div className={s.wrap}>
        <div className={s.footerGrid}>
          <div className={s.brand}>
            <Link href="/" aria-label="23 Films home">
              <Image src="/logo.png" width={42} height={41} alt={studio.name} unoptimized />
            </Link>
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
