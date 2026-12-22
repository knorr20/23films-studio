import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ScrollReveal, LineReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import { createPageMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(pageSeo.contact);

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=10710+Burbank+Blvd%2C+North+Hollywood%2C+CA+91601";

export default function ContactPage() {
  return (
    <section className="section-padding pt-[calc(8rem+env(safe-area-inset-top,0px))] md:pt-[calc(10rem+env(safe-area-inset-top,0px))]">
      <div className="max-content max-w-3xl">
        <ScrollReveal>
          <p className="text-caption mb-4">Contact</p>
          <h1 className="font-display text-4xl text-display text-text md:text-6xl">
            Start a Project
          </h1>
        </ScrollReveal>

        <LineReveal className="my-12" />

        <ScrollReveal>
          <p className="max-w-2xl text-base leading-relaxed text-text-muted">
            Tell us what you&apos;re planning. Whether you have a detailed brief
            or just an idea, we&apos;d love to hear from you.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-12 space-y-8">
            <div>
              <p className="text-caption mb-3">Email</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-2xl tracking-tight text-text transition-opacity duration-300 hover:opacity-70 md:text-4xl"
                >
                  {siteConfig.email}
                </a>
                <CopyEmailButton email={siteConfig.email} />
              </div>
            </div>

            <div>
              <p className="text-caption mb-2">Phone</p>
              {siteConfig.phones.map((phone, i) => (
                <a
                  key={phone}
                  href={`tel:${siteConfig.phoneLinks[i]}`}
                  className="block text-lg text-text transition-opacity hover:opacity-70"
                >
                  {phone}
                </a>
              ))}
            </div>

            <div>
              <p className="text-caption mb-3">Message us</p>
              <div className="flex flex-wrap gap-4 text-nav">
                <a
                  href={siteConfig.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-text"
                >
                  WhatsApp
                </a>
                <a
                  href={siteConfig.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-text"
                >
                  Telegram
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-text"
                >
                  Instagram
                </a>
              </div>
            </div>

            <address className="text-sm not-italic leading-relaxed text-text-muted">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors duration-300 hover:text-text"
              >
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}, {siteConfig.address.region}{" "}
                {siteConfig.address.postalCode}
              </a>
            </address>
          </div>
        </ScrollReveal>
      </div>

      <div className="max-content mt-20 border-t border-border pt-8">
        <Link href="/work" className="text-nav link-arrow text-text-muted">
          View our work →
        </Link>
      </div>
    </section>
  );
}
