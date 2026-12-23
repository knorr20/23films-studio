export interface Service {
  title: string;
  description: string;
  projectSlug: string;
  imageAlt: string;
  detailHref?: string;
  detailLabel?: string;
}

export interface AdditionalService {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

export const services: Service[] = [
  {
    title: "Commercial & Brand Films",
    description:
      "We create commercials and brand films for product launches, advertising campaigns and digital platforms.",
    projectSlug: "lamborghini-aventador",
    imageAlt:
      "White Lamborghini Aventador parked on a coastal road beneath a dark, cloudy sky",
    detailHref: "/services/commercial-video-production",
    detailLabel: "Commercial production →",
  },
  {
    title: "Fashion & Sports Campaigns",
    description:
      "Campaign films, photography and social content for fashion, lifestyle and performance brands.",
    projectSlug: "lucent-ziaire-williams",
    imageAlt:
      "Ziaire Williams in silhouette beside a basketball in the LUCENT campaign",
  },
  {
    title: "Music Video Production",
    description:
      "Music videos for artists and record labels, from creative treatments and production design to cinematography and post-production.",
    projectSlug: "morten-artbat-hollow",
    imageAlt:
      "A man pushing a shopping cart through a library while a woman reclines inside it and reaches upward",
  },
  {
    title: "Film & Episodic Production",
    description:
      "Production for short films, feature films and scripted series, working with directors, producers and independent filmmakers.",
    projectSlug: "sandy-aouad-beauty-of-poverty",
    imageAlt:
      "A woman in a red dress floating underwater, her hair drifting around her",
  },
  {
    title: "Corporate Video Production",
    description:
      "Company films, executive interviews, founder stories and event coverage for businesses and organizations.",
    projectSlug: "growerev",
    imageAlt:
      "A person in headphones seen from behind, facing a wall of video screens",
  },
  {
    title: "Real Estate Video Production",
    description:
      "Cinematic property films for luxury real estate, architectural projects and residential developments.",
    projectSlug: "estate-in-palma-de-mallorca-spain",
    imageAlt:
      "Modern white villa with a swimming pool, terrace, and palm trees in Mallorca, Spain",
  },
];

export const additionalServices: AdditionalService[] = [
  {
    title: "Commercial Photography",
    description:
      "Product, portrait, editorial and campaign photography in studio and on location.",
  },
  {
    title: "Podcast Production",
    description:
      "Multi-camera recording, professional lighting, audio and editing for video podcasts.",
  },
  {
    title: "Post-Production",
    description:
      "Video editing, color grading, sound design and final delivery for digital and broadcast formats.",
  },
  {
    title: "Studio Rental",
    description:
      "Our fully equipped production studio in North Hollywood, Los Angeles.",
    href: "https://23photostudio.com/",
    linkLabel: "Explore studio →",
  },
];
