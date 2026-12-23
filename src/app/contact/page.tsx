import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { siteConfig } from "@/data/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";
import { InquiryForm } from "./InquiryForm";
import s from "./contact.module.css";

export const metadata: Metadata = createPageMetadata(pageSeo.contact);
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=10710+Burbank+Blvd%2C+North+Hollywood%2C+CA+91601";

export default function ContactPage() {
  const { email, phones, phoneLinks, social, address } = siteConfig;
  return (
    <section className={s.layout}>
      <div className={s.intro}>
        <p className="text-caption">Contact</p>
        <h1>Start a project</h1>
        <p>Tell us what you’re planning. A few lines about the idea, timing and budget are enough to get started.</p>
      </div>
      <InquiryForm />
      <div className={s.direct}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={`mailto:${email}`} className="text-2xl tracking-tight xl:text-3xl">{email}</a>
          <CopyEmailButton email={email} />
        </div>
        {phones.map((phone, i) => <a href={`tel:${phoneLinks[i]}`} key={phone} className="text-lg">{phone}</a>)}
        <div className="text-nav flex flex-wrap gap-4 text-text-muted">
          {Object.entries(social).map(([name,url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}
        </div>
        <address>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            {address.street}<br />{address.city}, {address.region} {address.postalCode}
          </a>
        </address>
      </div>
    </section>
  );
}
