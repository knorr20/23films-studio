// Small, finished covers are served as supplied. The card sets the crop.
export const originalCovers = {
  forge: {
    src: "/work/sam-asghari-forge/forge-valley.webp",
    width: 1536,
    height: 640,
    alt: "A river winds through a sunlit valley beneath the words “The pain you feel today will be the strength you feel tomorrow.”",
  },
  beautyOfPoverty: {
    src: "/work/sandy-aouad-beauty-of-poverty/blue-doorway.webp",
    width: 1536,
    height: 693,
    alt: "A woman in a gown stands in an arched doorway between two blue-lit windows.",
  },
} as const;

export function getOriginalCover(src: string) {
  return Object.values(originalCovers).find((cover) => cover.src === src);
}
