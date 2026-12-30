/**
 * Confirmed video publication metadata.
 *
 * Duration comes from Vimeo oEmbed and Vimeo API v2, retrieved 2026-12-22.
 * For most videos, uploadDate is the Vimeo upload timestamp. Vimeo did not
 * include a timezone, so those values keep the confirmed time without an
 * invented offset.
 * Hollow, Humans, and Culture use the first-publication timestamps from the
 * official ARTBAT YouTube channel, including the confirmed time and offset.
 */

export interface VimeoPublication {
  vimeoId: string;
  uploadDate: string;
  durationSeconds: number;
  duration: string;
}

export const vimeoPublications: Record<string, VimeoPublication> = {
  "showreel-2027": {
    vimeoId: "1257210972",
    uploadDate: "2026-12-21T21:23:42",
    durationSeconds: 81,
    duration: "PT1M21S",
  },
  "lamborghini-aventador": {
    vimeoId: "1202006049",
    uploadDate: "2026-06-17T00:07:45",
    durationSeconds: 43,
    duration: "PT43S",
  },
  "lucent-ziaire-williams": {
    vimeoId: "1257234452",
    uploadDate: "2026-12-22T00:28:43",
    durationSeconds: 30,
    duration: "PT30S",
  },
  "estate-in-palma-de-mallorca-spain": {
    vimeoId: "1202300697",
    uploadDate: "2026-06-17T18:17:55",
    durationSeconds: 49,
    duration: "PT49S",
  },
  "new-video-for-nuvola-capitanio": {
    vimeoId: "1202300317",
    uploadDate: "2026-06-17T18:15:47",
    durationSeconds: 84,
    duration: "PT1M24S",
  },
  "lucent-out-to-sea": {
    vimeoId: "1202001174",
    uploadDate: "2026-06-16T23:30:44",
    durationSeconds: 64,
    duration: "PT1M4S",
  },
  "ben-pakulski": {
    vimeoId: "1202001870",
    uploadDate: "2026-06-16T23:35:55",
    durationSeconds: 83,
    duration: "PT1M23S",
  },
  "sam-asghari-forge": {
    vimeoId: "1126304067",
    uploadDate: "2025-10-10T15:54:29",
    durationSeconds: 63,
    duration: "PT1M3S",
  },
  "morten-artbat-hollow": {
    vimeoId: "1126298417",
    uploadDate: "2024-09-13T07:00:08-07:00",
    durationSeconds: 304,
    duration: "PT5M4S",
  },
  "lucent-darkroom": {
    vimeoId: "1258645172",
    uploadDate: "2026-12-29T17:35:22",
    durationSeconds: 63,
    duration: "PT1M3S",
  },
  "artbat-braev-humans": {
    vimeoId: "1126297949",
    uploadDate: "2024-11-15T07:00:07-08:00",
    durationSeconds: 270,
    duration: "PT4M30S",
  },
  "morten-artbat-culture": {
    vimeoId: "1126295526",
    uploadDate: "2025-05-30T08:00:08-07:00",
    durationSeconds: 232,
    duration: "PT3M52S",
  },
  "porsche-gt3": {
    vimeoId: "1126302394",
    uploadDate: "2025-10-10T15:47:53",
    durationSeconds: 48,
    duration: "PT48S",
  },
  "lucent-show-up": {
    vimeoId: "1202001083",
    uploadDate: "2026-06-16T23:30:08",
    durationSeconds: 80,
    duration: "PT1M20S",
  },
  "lucent-frame-by-frame": {
    vimeoId: "1134984176",
    uploadDate: "2025-11-08T20:39:30",
    durationSeconds: 64,
    duration: "PT1M4S",
  },
  growerev: {
    vimeoId: "1202299049",
    uploadDate: "2026-06-17T18:08:48",
    durationSeconds: 315,
    duration: "PT5M15S",
  },
  "antischool-speak-up": {
    vimeoId: "1126297224",
    uploadDate: "2025-10-10T15:26:15",
    durationSeconds: 94,
    duration: "PT1M34S",
  },
  "soda-please": {
    vimeoId: "1126304129",
    uploadDate: "2025-10-10T15:54:46",
    durationSeconds: 89,
    duration: "PT1M29S",
  },
  "muscle-intelligence": {
    vimeoId: "1202299046",
    uploadDate: "2026-06-17T18:08:48",
    durationSeconds: 210,
    duration: "PT3M30S",
  },
  "new-video-for-upholstery-inc": {
    vimeoId: "1126299379",
    uploadDate: "2025-10-10T15:35:10",
    durationSeconds: 65,
    duration: "PT1M5S",
  },
  "aston-martin-vantage-v12": {
    vimeoId: "1126296330",
    uploadDate: "2025-10-10T15:22:19",
    durationSeconds: 25,
    duration: "PT25S",
  },
  "soda-please-ii-teaser": {
    vimeoId: "1202300493",
    uploadDate: "2026-06-17T18:16:50",
    durationSeconds: 52,
    duration: "PT52S",
  },
  "mandi-holding": {
    vimeoId: "1202001984",
    uploadDate: "2026-06-16T23:36:33",
    durationSeconds: 45,
    duration: "PT45S",
  },
  // Vimeo shows the upload time to the minute, with no time zone.
  "roses-and-lilies": {
    vimeoId: "1258265555",
    uploadDate: "2026-12-27T22:40",
    durationSeconds: 58,
    duration: "PT58S",
  },
  "who-i-am": {
    vimeoId: "1202299048",
    uploadDate: "2026-06-17T18:08:48",
    durationSeconds: 75,
    duration: "PT1M15S",
  },
  "cheers-brother": {
    vimeoId: "1129361269",
    uploadDate: "2025-10-21T19:31:50",
    durationSeconds: 332,
    duration: "PT5M32S",
  },
  "sandy-aouad-beauty-of-poverty": {
    vimeoId: "1126297394",
    uploadDate: "2025-10-10T15:26:58",
    durationSeconds: 144,
    duration: "PT2M24S",
  },
};

export function getVimeoPublication(slug: string): VimeoPublication | undefined {
  return vimeoPublications[slug];
}
