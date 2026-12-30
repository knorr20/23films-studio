import { getOriginalCover } from "@/data/original-covers";
import type { Metadata } from "next";
import {
  PROJECT_CATEGORY_LABELS,
  type Project,
} from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getVimeoPublication } from "@/data/vimeo-metadata";

export function absoluteUrl(path = ""): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  ogImage = "/hero/og.jpg",
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogImage?: string;
}): Metadata {
  const url = absoluteUrl(path);
  const original = getOriginalCover(ogImage);

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: original?.width ?? 1920,
          height: original?.height ?? 1080,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const pageSeo = {
  home: {
    title: "Los Angeles Video Production Company | 23 Films",
    description:
      "23 Films is an independent Los Angeles production company creating commercials, music videos and narrative films, with a studio in North Hollywood.",
    path: "/",
  },
  work: {
    title: "Work | Commercial, Music Video & Narrative",
    description:
      "Portfolio of commercial films, music videos, and narrative work by 23 Films, a North Hollywood production studio serving Los Angeles and beyond.",
    path: "/work",
  },
  services: {
    title: "Video Production Services in Los Angeles | 23 Films",
    description:
      "23 Films is a Los Angeles video production company specializing in commercials, music videos, brand campaigns, corporate videos and narrative films.",
    path: "/services",
  },
  commercial: {
    title: "Commercial Video Production in Los Angeles | 23 Films",
    description:
      "23 Films produces commercials and brand films in Los Angeles. Watch work for LUCENT and RR Auto-Group and send us a brief for your next campaign.",
    path: "/services/commercial-video-production",
  },
  musicVideo: {
    title: "Music Video Production in Los Angeles | 23 Films",
    description:
      "23 Films produces music videos in Los Angeles for artists and labels. Watch Hollow, Humans and Culture, then send us your track for a treatment and estimate.",
    path: "/services/music-video-production",
  },
  fashionSports: {
    title: "Fashion & Sports Campaign Production in Los Angeles | 23 Films",
    description:
      "23 Films shoots fashion campaigns, athlete films and product photography in Los Angeles. Watch LUCENT with Ziaire Williams and Forge with Sam Asghari.",
    path: "/services/fashion-sports-campaign-production",
  },
  automotive: {
    title: "Automotive Video Production in Los Angeles | 23 Films",
    description:
      "23 Films produces car commercials and automotive films in Los Angeles. Watch the Porsche GT3, Lamborghini Aventador and Aston Martin Vantage V12 in motion.",
    path: "/services/automotive-video-production",
  },
  filmEpisodic: {
    title: "Film & Episodic Production in Los Angeles | 23 Films",
    description:
      "23 Films produces feature films, shorts and scripted series in Los Angeles. Watch the Beauty of Poverty teaser and explore our approach to episodic production.",
    path: "/services/film-episodic-production",
  },
  about: {
    title: "About 23 Films | Los Angeles Production Company",
    description:
      "Meet the founders of 23 Films, an independent Los Angeles production company creating commercials, music videos and narrative films since 2023.",
    path: "/about",
  },
  contact: {
    title: "Contact 23 Films | Los Angeles Video Production",
    description:
      "Get in touch with 23 Films, an independent production company in Los Angeles. Let's discuss your next commercial, music video, brand campaign or film.",
    path: "/contact",
  },
} as const;

export function projectPageTitle(project: Project): string {
  const meta =
    project.client ?? PROJECT_CATEGORY_LABELS[project.category];
  return `${project.title} | ${meta}`;
}

export function projectSeoDescription(project: Project): string {
  const cleaned = project.description
    .replace(/\s*FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST\.?/gi, "")
    .replace(/\s*OFFICIAL MUSIC VIDEO\s*[.—]?\s*/gi, "Official music video. ")
    .replace(/\s+/g, " ")
    .trim();

  const firstSentence = cleaned.split(/(?<=[.!])\s+/)[0]?.trim() ?? project.title;
  const normalized =
    firstSentence.charAt(0).toUpperCase() +
    firstSentence.slice(1).toLowerCase();
  const body = normalized.endsWith(".") ? normalized : `${normalized}.`;
  const suffix = " Produced by 23 Films in North Hollywood.";
  const result = `${body}${suffix}`;

  return result.length <= 160 ? result : `${result.slice(0, 157)}...`;
}

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

export function buildSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "@id": ORG_ID,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        foundingDate: "2023",
        founder: [
          {
            "@type": "Person",
            name: "Denys Kurta",
            jobTitle: "Co-Founder, Director & Cinematographer",
          },
          {
            "@type": "Person",
            name: "Denys Lysykh",
            jobTitle: "Co-Founder, Producer",
          },
        ],
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: siteConfig.phoneLinks[0],
        description: siteConfig.description,
        image: absoluteUrl("/hero/og.jpg"),
        logo: absoluteUrl("/logo.png"),
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.telegram,
          siteConfig.social.whatsapp,
          siteConfig.studioRentalUrl,
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 34.1719,
          longitude: -118.3186,
        },
        areaServed: {
          "@type": "City",
          name: "Los Angeles",
        },
        priceRange: "$$$",
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function buildVideoJsonLd(project: Project) {
  const publication = getVimeoPublication(project.slug);
  const hasConfirmedPublication =
    publication?.vimeoId === project.vimeoId &&
    Boolean(publication.uploadDate) &&
    Boolean(publication.duration);

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: project.title,
    description: project.seoDescription ?? projectSeoDescription(project),
    thumbnailUrl: absoluteUrl(project.thumbnail),
    ...(hasConfirmedPublication
      ? {
          uploadDate: publication.uploadDate,
          duration: publication.duration,
        }
      : {}),
    embedUrl: project.vimeoHash
      ? `https://player.vimeo.com/video/${project.vimeoId}?h=${project.vimeoHash}`
      : `https://player.vimeo.com/video/${project.vimeoId}`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.url,
    },
  };
}

const serviceTypes = {
  commercial: "Commercial Video Production",
  musicVideo: "Music Video Production",
  fashionSports: "Fashion & Sports Campaign Production",
  automotive: "Automotive Video Production",
  filmEpisodic: "Film & Episodic Production",
} as const;

type ServiceKey = keyof typeof serviceTypes;

export function buildServiceJsonLd(key: ServiceKey) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${serviceTypes[key]} in Los Angeles`,
    description: pageSeo[key].description,
    url: absoluteUrl(pageSeo[key].path),
    serviceType: serviceTypes[key],
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "City",
      name: "Los Angeles",
    },
  };
}

export function buildServiceBreadcrumbJsonLd(key: ServiceKey) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: absoluteUrl("/services"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${serviceTypes[key]} in Los Angeles`,
        item: absoluteUrl(pageSeo[key].path),
      },
    ],
  };
}

export function buildCommercialServiceJsonLd() {
  return buildServiceJsonLd("commercial");
}

export function buildCommercialBreadcrumbJsonLd() {
  return buildServiceBreadcrumbJsonLd("commercial");
}

export function buildBreadcrumbJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Work",
        item: absoluteUrl("/work"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: absoluteUrl(`/work/${project.slug}`),
      },
    ],
  };
}
