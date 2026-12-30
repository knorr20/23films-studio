import { projects, type Project, type ProjectCategory } from "@/data/projects";

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

// Home and Work share the curated order. Keep the archive intact for project URLs and SEO.
const openingOrder = [
  "lucent-ziaire-williams",
  "lamborghini-aventador",
  "roses-and-lilies",
  "morten-artbat-hollow",
  "lucent-darkroom",
  "soda-please",
  "lucent-out-to-sea",
  "cheers-brother",
  "sandy-aouad-beauty-of-poverty",
  "who-i-am",
  "sam-asghari-forge",
];
const rank = (p: Project) => {
  if (p.slug === "ben-pakulski") return openingOrder.length + 1;
  const i = openingOrder.indexOf(p.slug);
  return i < 0 ? openingOrder.length : i;
};
const portfolio = projects.filter(p => p.category !== "showreel").sort((a, b) => rank(a) - rank(b));

export function getProjectsByCategory(category: ProjectCategory | "all"): Project[] {
  if (category === "all") return portfolio;
  return portfolio.filter((p) => p.category === category);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function formatProjectMeta(project: Project): string {
  return project.cardMeta ?? project.client ?? project.subtitle ?? "";
}
