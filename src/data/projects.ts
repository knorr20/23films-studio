export type ProjectCategory =
  | "showreel"
  | "commercial"
  | "music-video"
  | "narrative";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  showreel: "Showreel",
  commercial: "Commercial",
  "music-video": "Music Video",
  narrative: "Narrative",
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "commercial",
  "music-video",
  "narrative",
];

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  client?: string;
  cardMeta?: string;
  vimeoId: string;
  vimeoHash?: string;
  thumbnail: string;
  preservePoster?: boolean;
  seoDescription?: string;
  previewVideo?: string;
  featured: boolean;
  description: string;
  stills?: string[];
  stillsMetadata?: {
    width: number;
    widthByIndex?: Record<number, number>;
    height: number;
    alt: string[];
    avifWidths?: number[];
  };
  gallery?: { heading?: string; eyebrow?: string; kind: "teaser" | "video"; ratio: number; layout?: "spreads" };
  stillsFit?: "cover" | "contain";
  stillsLayout?: "stack" | "grid";
  wide?: boolean;
}

export const SHOWREEL_VIMEO_ID = "1257210972";

export const projects: Project[] = [
  {
    slug: "showreel-2027",
    title: "Showreel 2027",
    category: "showreel",
    client: "23 Films",
    cardMeta: "Showreel",
    vimeoId: "1257210972",
    thumbnail: "/work/showreel-2027/card-thumb.jpg",
    featured: true,
    wide: true,
    description:
      "SHOWREEL 2027. COMMERCIAL, AUTOMOTIVE, REAL ESTATE, MUSIC VIDEO, AND NARRATIVE WORK, CUT TOGETHER FROM THE 23 FILMS ARCHIVE. FULL PRODUCTION, FROM CONCEPT TO POST.",
    stills: [
      "/work/showreel-2027/still01.jpg",
      "/work/showreel-2027/still02.jpg",
      "/work/showreel-2027/still03.jpg",
      "/work/showreel-2027/still04.jpg",
      "/work/showreel-2027/still05.jpg",
      "/work/showreel-2027/still06.jpg",
    ],
    stillsFit: "contain",
  },
  {
    slug: "lamborghini-aventador",
    title: "Lamborghini Aventador",
    category: "commercial",
    client: "RR Auto-Group",
    vimeoId: "1202006049",
    thumbnail: "/work/lamborghini-aventador/vimeo-poster.jpg",
    featured: true,
    description:
      "COMMERCIAL FOR RR AUTO-GROUP. DRAMATIC LIGHT, OPEN ROAD, AND PRESENCE IN MOTION. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/lamborghini-aventador/still01.png",
      "/work/lamborghini-aventador/still02.png",
      "/work/lamborghini-aventador/still03.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "lucent-ziaire-williams",
    title: "Ziaire Williams",
    category: "commercial",
    client: "LUCENT",
    vimeoId: "1257234452",
    vimeoHash: "68d37b4eef",
    thumbnail: "/work/lucent-ziaire-williams.webp",
    featured: false,
    description:
      "A campaign film for LUCENT featuring Ziaire Williams. A visual exploration of sport, fashion and individuality. Produced by 23 Films in Los Angeles.",
    seoDescription:
      "A campaign film for LUCENT featuring Ziaire Williams. A visual exploration of sport, fashion and individuality. Produced by 23 Films in Los Angeles.",
    stills: [
      "/work/lucent-ziaire-williams/still01.webp",
      "/work/lucent-ziaire-williams/still02.webp",
      "/work/lucent-ziaire-williams/still03.webp",
      "/work/lucent-ziaire-williams/still04.webp",
    ],
    stillsFit: "contain",
    stillsLayout: "grid",
  },
  {
    slug: "estate-in-palma-de-mallorca-spain",
    title: "Mallorca Estate",
    category: "commercial",
    client: "Engel & Völkers",
    vimeoId: "1202300697",
    thumbnail: "/work/estate-in-palma-de-mallorca-spain/still01.png",
    featured: true,
    description:
      "COMMERCIAL FOR ENGEL & VÖLKERS. MALLORCA ESTATE: ARCHITECTURE, LANDSCAPE, AND MEDITERRANEAN LIFESTYLE. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/estate-in-palma-de-mallorca-spain/still01.png",
      "/work/estate-in-palma-de-mallorca-spain/still02.png",
      "/work/estate-in-palma-de-mallorca-spain/still03.png",
      "/work/estate-in-palma-de-mallorca-spain/still04.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "new-video-for-nuvola-capitanio",
    title: "London's Most Unique Penthouse",
    category: "commercial",
    client: "Engel & Völkers",
    vimeoId: "1202300317",
    thumbnail: "/work/new-video-for-nuvola-capitanio/still01.png",
    featured: true,
    description:
      "COMMERCIAL FOR ENGEL & VÖLKERS. LONDON'S MOST DISTINCTIVE PENTHOUSE. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/new-video-for-nuvola-capitanio/still01.png",
      "/work/new-video-for-nuvola-capitanio/still02.png",
      "/work/new-video-for-nuvola-capitanio/still03.png",
      "/work/new-video-for-nuvola-capitanio/still04.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "lucent-out-to-sea",
    title: "Out to Sea",
    category: "commercial",
    client: "Lucent",
    vimeoId: "1202001174",
    thumbnail: "/work/lucent-out-to-sea.jpg",
    featured: false,
    description:
      "BRAND CAMPAIGN FOR LUCENT. YACHT LIFE, COASTAL GOLDEN HOUR, AND EDITORIAL EASE ON THE OPEN WATER. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/lucent-out-to-sea/still01.png",
      "/work/lucent-out-to-sea/still02.png",
      "/work/lucent-out-to-sea/still03.png",
      "/work/lucent-out-to-sea/still04.png",
      "/work/lucent-out-to-sea/still05.png",
      "/work/lucent-out-to-sea/still06.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "ben-pakulski",
    title: "Ben Pakulski",
    category: "commercial",
    client: "Ben Pakulski",
    vimeoId: "1202001870",
    thumbnail: "/work/ben-pakulski/vimeo-poster.jpg",
    featured: true,
    description:
      "Fitness and personal brand content with dynamic pacing and strong visual identity. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/ben-pakulski/still01.webp",
      "/work/ben-pakulski/still02.webp",
      "/work/ben-pakulski/still03.webp",
      "/work/ben-pakulski/still04.webp",
    ],
    stillsFit: "contain",
  },
  {
    slug: "sam-asghari-forge",
    title: "Forge",
    category: "commercial",
    client: "Sam Asghari",
    vimeoId: "1126304067",
    thumbnail: "/work/sam-asghari-forge/vimeo-poster.jpg",
    featured: false,
    description:
      "BRAND FILM FOR SAM ASGHARI. BOXING RINGS, DESERT GRIND, GOLDEN HOUR TRAINING, AND RAW ATHLETIC POWER. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/sam-asghari-forge/still01.png",
      "/work/sam-asghari-forge/still02.png",
      "/work/sam-asghari-forge/still03.png",
      "/work/sam-asghari-forge/still04.png",
      "/work/sam-asghari-forge/still05.png",
      "/work/sam-asghari-forge/still06.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "morten-artbat-hollow",
    title: "MORTEN & ARTBAT ft. Bonn. \"Hollow\"",
    category: "music-video",
    client: "ARTBAT",
    vimeoId: "1126298417",
    thumbnail: "/work/morten-artbat-hollow/card-thumb.png",
    featured: false,
    gallery: { heading: "Hollow", eyebrow: "MORTEN & ARTBAT feat. Bonn", kind: "video", ratio: 16 / 9, layout: "spreads" },
    seoDescription: "Watch Hollow, the official music video for MORTEN & ARTBAT featuring Bonn, produced by 23 Films with cinematography by Denys Kurta.",
    description:
      "A couple takes a shopping cart from the aisles of a bookstore to the open desert. At night, it rolls through the city empty.\n\nOfficial music video by 23\u00a0Films, from concept to final cut.",
    stills: [
      "/work/morten-artbat-hollow/still01.webp",
      "/work/morten-artbat-hollow/still02.webp",
      "/work/morten-artbat-hollow/still03.webp",
      "/work/morten-artbat-hollow/still04.webp",
      "/work/morten-artbat-hollow/still05.webp",
      "/work/morten-artbat-hollow/still06.webp",
      "/work/morten-artbat-hollow/still07.webp",
      "/work/morten-artbat-hollow/still08.webp",
      "/work/morten-artbat-hollow/still09.webp",
      "/work/morten-artbat-hollow/still10.webp",
      "/work/morten-artbat-hollow/still11.webp",
      "/work/morten-artbat-hollow/still12.webp",
      "/work/morten-artbat-hollow/still13.webp",
      "/work/morten-artbat-hollow/still14.webp",
      "/work/morten-artbat-hollow/still15.webp",
      "/work/morten-artbat-hollow/still16.webp",
      "/work/morten-artbat-hollow/still17.webp",
    ],
    stillsMetadata: {
      width: 1891,
      widthByIndex: { 5: 1890 },
      height: 2363,
      avifWidths: [1080, 1440, 1891],
      alt: [
        "A couple embraces under a pink sky, sunlight catching the woman’s hair.",
        "A woman sits in a shopping cart as a man pushes her between tall shelves of books.",
        "A man takes a shot on an outdoor basketball court as a woman films him from the cart.",
        "In a pink hoodie, the woman raises her arms as the cart rolls past a subway train.",
        "The couple plays in the sunlight against the downtown skyline.",
        "Separate close-ups of the couple at dusk, framed by palm trees and storefront lights.",
        "Light falls through a metal gate and a shopping cart wheel passes over the pavement.",
        "A man pauses under a row of lights along a city street at night.",
        "A woman stands by a shopping cart under a neon liquor store sign.",
        "A shopping cart passes the illuminated Los Angeles Theatre marquee.",
        "A man leans against a glowing window and looks down at the street.",
        "An empty shopping cart on a city block at night and two figures beneath an overpass.",
        "A figure runs up a curved parking ramp and past dark storefronts.",
        "A potted plant between the couple, two figures running along the beach and a close-up by the sea.",
        "The couple pushes the cart across an expanse of sand with mountains in the distance.",
        "Sunlight falls across the couple as they embrace, walk side by side and touch fingertips.",
        "A woman in a wide-brimmed floral hat speaks to a man at an outdoor stall.",
      ],
    },
    stillsLayout: "grid",
    stillsFit: "contain",
  },
  {
    slug: "artbat-braev-humans",
    title: "ARTBAT ft. Braev. \"Humans\"",
    category: "music-video",
    client: "ARTBAT",
    vimeoId: "1126297949",
    thumbnail: "/work/artbat-braev-humans/vimeo-poster.jpg",
    featured: false,
    gallery: { heading: "Humans", eyebrow: "ARTBAT feat. Braev", kind: "video", ratio: 16 / 9 },
    seoDescription: "The official music video for Humans by ARTBAT feat. Braev, produced by 23 Films. A child photographs blindfolded strangers across New York.",
    description:
      "A child in a red beanie photographs blindfolded strangers on the streets of New York. One by one, they look at their portraits.\n\nOfficial music video by 23\u00a0Films, from concept to final cut.",
    stills: [
      "/work/artbat-braev-humans/still01.webp",
      "/work/artbat-braev-humans/still02.webp",
      "/work/artbat-braev-humans/still03.webp",
      "/work/artbat-braev-humans/still04.webp",
      "/work/artbat-braev-humans/still05.webp",
      "/work/artbat-braev-humans/still06.webp",
      "/work/artbat-braev-humans/still07.webp",
      "/work/artbat-braev-humans/still08.webp",
      "/work/artbat-braev-humans/still09.webp",
      "/work/artbat-braev-humans/still10.webp",
      "/work/artbat-braev-humans/still11.webp",
      "/work/artbat-braev-humans/still12.webp",
      "/work/artbat-braev-humans/still13.webp",
      "/work/artbat-braev-humans/still14.webp",
      "/work/artbat-braev-humans/still15.webp",
      "/work/artbat-braev-humans/still16.webp",
    ],
    stillsMetadata: {
      width: 1891,
      height: 2363,
      avifWidths: [1080, 1440, 1891],
      alt: [
        "A child in a red beanie looks across the Brooklyn Bridge, the Humans title over Manhattan, and an instant camera.",
        "A child raises an instant camera under the lights of Times Square.",
        "Three people in blue blindfolds on a city street and in a subway station.",
        "A man at a fence, the child taking his portrait and the man looking down at the print.",
        "The child approaches a man in a blue blindfold on a brownstone stoop.",
        "Two friends examine an instant photograph together against a brick wall.",
        "A skateboarder rolls down the street and sits on the steps.",
        "The child hands over a print and two firefighters look at photographs outside the station.",
        "A blindfolded artist paints a wall as cars pass the mural.",
        "The child walks toward the mural and the artist looks at an instant print.",
        "The child photographs a guitarist wearing a blue blindfold in the park.",
        "The guitarist sets his instrument aside and smiles at the photograph.",
        "A woman on a fire escape looks at the portrait taken by the child below.",
        "A couple studies a map in blindfolds, a city park in autumn and the couple laughing over a print.",
        "A smiling man, the Howard Street sign and two friends sharing a photograph.",
        "A woman in a subway station and two men on the street look up without their blindfolds.",
      ],
    },
    stillsLayout: "grid",
    stillsFit: "contain",
  },
  {
    slug: "morten-artbat-culture",
    title: "MORTEN & ARTBAT. \"Culture\"",
    category: "music-video",
    client: "ARTBAT",
    vimeoId: "1126295526",
    thumbnail: "/work/morten-artbat-culture.jpg",
    featured: false,
    description:
      "OFFICIAL MUSIC VIDEO. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/morten-artbat-culture/still01.png",
      "/work/morten-artbat-culture/still02.png",
      "/work/morten-artbat-culture/still03.png",
      "/work/morten-artbat-culture/still04.png",
      "/work/morten-artbat-culture/still05.png",
      "/work/morten-artbat-culture/still06.png",
      "/work/morten-artbat-culture/still07.png",
      "/work/morten-artbat-culture/still08.png",
      "/work/morten-artbat-culture/still09.png",
      "/work/morten-artbat-culture/still10.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "porsche-gt3",
    title: "Porsche GT3",
    category: "commercial",
    client: "Porsche",
    vimeoId: "1126302394",
    thumbnail: "/work/porsche-gt3/vimeo-poster.jpg",
    featured: true,
    description:
      "COMMERCIAL FOR PORSCHE GT3. PACE, PRECISION, AND PRESENCE IN MOTION. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/porsche-gt3/still01.png",
      "/work/porsche-gt3/still02.png",
      "/work/porsche-gt3/still03.png",
      "/work/porsche-gt3/still04.png",
      "/work/porsche-gt3/still05.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "lucent-show-up",
    title: "Show Up",
    category: "commercial",
    client: "Lucent",
    vimeoId: "1202001083",
    thumbnail: "/work/lucent-show-up.jpg",
    featured: false,
    description:
      "BRAND CAMPAIGN FOR LUCENT. EDITORIAL PORTRAITS, LUXURY FASHION, AND THE ENERGY OF ARRIVAL. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/lucent-show-up/still01.png",
      "/work/lucent-show-up/still02.png",
      "/work/lucent-show-up/still03.png",
      "/work/lucent-show-up/still04.png",
      "/work/lucent-show-up/still05.png",
      "/work/lucent-show-up/still06.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "lucent-frame-by-frame",
    title: "Frame by Frame",
    category: "commercial",
    client: "Lucent",
    vimeoId: "1134984176",
    thumbnail: "/work/lucent-frame-by-frame.jpg",
    featured: false,
    description:
      "BRAND CAMPAIGN FOR LUCENT. VINTAGE CALIFORNIA, FILM GRAIN, AND ROMANCE CAPTURED FRAME BY FRAME. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/lucent-frame-by-frame/still01.png",
      "/work/lucent-frame-by-frame/still02.png",
      "/work/lucent-frame-by-frame/still03.png",
      "/work/lucent-frame-by-frame/still04.png",
      "/work/lucent-frame-by-frame/still05.png",
      "/work/lucent-frame-by-frame/still06.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "growerev",
    title: "GroweRev Brand Film",
    category: "commercial",
    client: "GroweRev",
    vimeoId: "1202299049",
    thumbnail: "/work/growerev/vimeo-poster.jpg",
    featured: false,
    description:
      "BRAND FILM FOR GROWEREV. EDITORIAL PACING AND PRODUCT-FOCUSED VISUALS. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/growerev/still01.webp",
      "/work/growerev/still02.webp",
      "/work/growerev/still03.webp",
      "/work/growerev/still04.webp",
      "/work/growerev/still05.png",
      "/work/growerev/still06.png",
      "/work/growerev/still07.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "antischool-speak-up",
    title: "Speak Up",
    category: "commercial",
    client: "ANTISCHOOL",
    vimeoId: "1126297224",
    thumbnail: "/work/antischool-speak-up/card-thumb.png",
    featured: false,
    description:
      "BRAND FILM FOR ANTISCHOOL. TRAVEL, DISCOVERY, AND THE PATH TO SPEAKING UP. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/antischool-speak-up/still01.png",
      "/work/antischool-speak-up/still02.png",
      "/work/antischool-speak-up/still03.png",
      "/work/antischool-speak-up/still04.png",
      "/work/antischool-speak-up/still05.png",
      "/work/antischool-speak-up/still06.png",
      "/work/antischool-speak-up/still07.png",
      "/work/antischool-speak-up/still08.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "soda-please",
    title: "Soda Please",
    subtitle: "Original Soda Please, Teaser",
    cardMeta: "Original",
    category: "narrative",
    vimeoId: "1126304129",
    thumbnail: "/work/soda-please-poster.jpg",
    featured: false,
    description:
      "SHORT FILM TEASER. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/soda-please/still01.webp",
      "/work/soda-please/still02.webp",
      "/work/soda-please/still03.webp",
      "/work/soda-please/still04.webp",
    ],
    stillsFit: "contain",
  },
  {
    slug: "muscle-intelligence",
    title: "Muscle Intelligence",
    category: "commercial",
    client: "Ben Pakulski",
    vimeoId: "1202299046",
    thumbnail: "/work/muscle-intelligence/card-thumb.webp",
    featured: false,
    description:
      "EVENT COVERAGE AND BRAND FILM CAPTURING TRAINING, ENERGY, AND COMMUNITY. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/muscle-intelligence/still01.png",
      "/work/muscle-intelligence/still02.png",
      "/work/muscle-intelligence/still03.png",
      "/work/muscle-intelligence/still04.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "new-video-for-upholstery-inc",
    title: "New Life Upholstery",
    category: "commercial",
    client: "New Life",
    vimeoId: "1126299379",
    thumbnail: "/work/new-video-for-upholstery-inc/vimeo-poster.jpg",
    featured: false,
    description:
      "COMMERCIAL FOR NEW LIFE. UPHOLSTERY REIMAGINED WITH CINEMATIC AUTOMOTIVE DETAIL. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/new-video-for-upholstery-inc/still01.jpg",
      "/work/new-video-for-upholstery-inc/still02.webp",
      "/work/new-video-for-upholstery-inc/still03.webp",
      "/work/new-video-for-upholstery-inc/still04.webp",
    ],
    stillsFit: "contain",
  },
  {
    slug: "aston-martin-vantage-v12",
    title: "Aston Martin Vantage V12",
    category: "commercial",
    client: "Aston Martin",
    vimeoId: "1126296330",
    thumbnail: "/work/aston-martin-vantage-v12.webp",
    featured: false,
    description:
      "Automotive film emphasizing lines, power, and luxury craftsmanship. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/aston-martin-vantage-v12/still01.webp",
      "/work/aston-martin-vantage-v12/still02.webp",
      "/work/aston-martin-vantage-v12/still03.webp",
      "/work/aston-martin-vantage-v12/still04.png",
    ],
    stillsFit: "contain",
  },
  {
    slug: "soda-please-ii-teaser",
    title: "Soda Please II",
    subtitle: "Original Soda Please II, Teaser",
    cardMeta: "Original",
    category: "narrative",
    vimeoId: "1202300493",
    thumbnail: "/work/soda-please-ii-teaser/vimeo-poster.jpg",
    featured: false,
    description:
      "SHORT FILM TEASER. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/soda-please-ii-teaser/still01.webp",
      "/work/soda-please-ii-teaser/still02.webp",
      "/work/soda-please-ii-teaser/still03.webp",
      "/work/soda-please-ii-teaser/still04.webp",
    ],
    stillsFit: "contain",
  },
  {
    slug: "mandi-holding",
    title: "City of Tomorrow",
    category: "commercial",
    client: "Mardi Holding",
    vimeoId: "1202001984",
    thumbnail: "/work/mandi-holding.jpg",
    featured: false,
    description:
      "BRAND FILM FOR MARDI HOLDING. AERIAL VIEWS OF PROPERTIES, DEVELOPMENT, AND INFOGRAPHIC STORYTELLING. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/mandi-holding/still01.jpg",
      "/work/mandi-holding/still02.webp",
      "/work/mandi-holding/still03.webp",
      "/work/mandi-holding/still04.webp",
    ],
    stillsFit: "contain",
  },
  {
    slug: "roses-and-lilies",
    title: "Roses and Lilies",
    subtitle: "Original, Short Film",
    gallery: { kind: "teaser", ratio: 1400 / 622 },
    cardMeta: "",
    category: "narrative",
    vimeoId: "1258265555",
    vimeoHash: "3584923d1c",
    thumbnail: "/work/roses-and-lilies/cover.jpg",
    preservePoster: true,
    featured: false,
    description:
      "A psychological drama about grief and the refusal to let go. Intimate and unsettling, it is carried by its performances and its light.\n\nAn original film by 23\u00a0Films, shot in Los\u00a0Angeles.",
    seoDescription:
      "Watch the 58-second teaser for Roses and Lilies, an original short film by 23 Films about grief and the refusal to let go. Shot in Los Angeles.",
    stills: [
      "/work/roses-and-lilies/still01.webp",
      "/work/roses-and-lilies/still02.webp",
      "/work/roses-and-lilies/still03.webp",
      "/work/roses-and-lilies/still04.webp",
      "/work/roses-and-lilies/still05.webp",
      "/work/roses-and-lilies/still06.webp",
      "/work/roses-and-lilies/still07.webp",
      "/work/roses-and-lilies/still08.webp",
    ],
    stillsMetadata: {
      width: 1891,
      height: 2363,
      avifWidths: [1080, 1440, 1891],
      alt: [
        "A woman takes a phone call while watering plants in the garden.",
        "Josh on the phone at home, with letters and prescription bottles in a drawer.",
        "Josh reads a handwritten note and looks down.",
        "Three close-ups of Josh in the amber light of the living room.",
        "A house at night, a hand on a record player and a close-up of the stylus.",
        "A close-up of Josh’s eyes, an embrace and a man lying on the floor.",
        "A couple in silhouette between two shots of a record player.",
        "A woman by the window and Josh sitting against a green wall.",
      ],
    },
    stillsFit: "contain",
    stillsLayout: "grid",
  },
  {
    slug: "who-i-am",
    title: "Who Am I?",
    category: "narrative",
    client: "Original",
    vimeoId: "1202299048",
    thumbnail: "/work/who-i-am.webp",
    featured: false,
    description:
      "A cinematic character piece built around mood, performance, and intimate framing. FULL PRODUCTION BY 23 FILMS, FROM CONCEPT TO POST.",
    stills: [
      "/work/who-i-am/still01.webp",
      "/work/who-i-am/still02.webp",
      "/work/who-i-am/still03.webp",
      "/work/who-i-am/still04.webp",
    ],
    stillsFit: "contain",
  },
  {
    slug: "sandy-aouad-beauty-of-poverty",
    title: "Beauty of Poverty",
    subtitle: "Feature Film",
    category: "narrative",
    client: "Sandy Aouad",
    vimeoId: "1126297394",
    thumbnail: "/work/sandy-aouad-beauty-of-poverty/vimeo-poster.jpg",
    featured: false,
    description:
      "FEATURE FILM BY SANDY AOUAD. PREMIERED AT CANNES 2025. STREAMING ON AMAZON PRIME. DIRECTED AND PRODUCED BY 23 FILMS.",
    stills: [
      "/work/sandy-aouad-beauty-of-poverty/still01.png",
      "/work/sandy-aouad-beauty-of-poverty/still02.png",
      "/work/sandy-aouad-beauty-of-poverty/still03.png",
      "/work/sandy-aouad-beauty-of-poverty/still04.png",
      "/work/sandy-aouad-beauty-of-poverty/still05.png",
      "/work/sandy-aouad-beauty-of-poverty/still06.png",
      "/work/sandy-aouad-beauty-of-poverty/still07.png",
      "/work/sandy-aouad-beauty-of-poverty/still08.png",
    ],
    stillsFit: "contain",
  },
];
