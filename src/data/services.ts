export interface Service {
  id: string;
  title: string;
  description: string;
  projectSlug: string;
  projectCaption?: string;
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
    id: "commercial",
    title: "Commercial & Brand Films",
    description:
      "We work with agencies and brand teams to turn a brief into a commercial. We can plan one shoot for the main film, vertical ads and campaign photography.",
    projectSlug: "lamborghini-aventador",
    imageAlt:
      "White Lamborghini Aventador parked on a coastal road beneath a dark, cloudy sky",
    detailHref: "/services/commercial-video-production",
    detailLabel: "Explore commercial production",
  },
  {
    id: "music-videos",
    title: "Music Video Production",
    description:
      "Send us the track and any references you have. We develop a visual treatment around the music, direct the shoot and cut the video with the artist and label.",
    projectSlug: "morten-artbat-hollow",
    detailHref: "/services/music-video-production",
    detailLabel: "Explore music video production",
    projectCaption: "Hollow — MORTEN & ARTBAT feat. Bonn",
    imageAlt:
      "A man pushing a shopping cart through a library while a woman reclines inside it and reaches upward",
  },
  {
    id: "fashion-sports",
    title: "Fashion & Sports",
    description:
      "We shoot campaign films and stills for fashion and sports brands. We plan the lighting and movement around the athlete or model, from full looks to close details.",
    projectSlug: "lucent-ziaire-williams",
    detailHref: "/services/fashion-sports-campaign-production",
    detailLabel: "Explore fashion & sports campaigns",
    projectCaption: "LUCENT — Ziaire Williams",
    imageAlt:
      "Ziaire Williams in silhouette beside a basketball in the LUCENT campaign",
  },
  {
    id: "automotive",
    title: "Automotive Video Production",
    description:
      "We film cars on the road and the people who build and customize them. See how we approach a driving sequence, a model launch or a film for a workshop.",
    projectSlug: "porsche-gt3",
    detailHref: "/services/automotive-video-production",
    detailLabel: "Explore automotive production",
    imageAlt: "A blue Porsche GT3 seen from a low angle on a city street",
  },
  {
    id: "film-episodic",
    title: "Film & Episodic",
    description:
      "We work with directors and producers on shorts, features and scripted series. Bring us a script and we’ll map out the visual approach, crew and shooting schedule.",
    projectSlug: "sandy-aouad-beauty-of-poverty",
    detailHref: "/services/film-episodic-production",
    detailLabel: "Explore film & episodic production",
    imageAlt:
      "A woman in a red dress floating underwater, her hair drifting around her",
  },
  {
    id: "corporate",
    title: "Corporate Video",
    description:
      "We film founder stories, interviews and events. We pair conversations with footage of your team at work, then edit the material for your website or next presentation.",
    projectSlug: "growerev",
    projectCaption: "GroweRev",
    imageAlt:
      "A person in headphones seen from behind, facing a wall of video screens",
  },
  {
    id: "real-estate",
    title: "Real Estate",
    description:
      "We make property films for agents, architects and developers. We plan each shot around the light, the materials and the way one room leads into the next.",
    projectSlug: "estate-in-palma-de-mallorca-spain",
    projectCaption: "Estate in Palma de Mallorca",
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
