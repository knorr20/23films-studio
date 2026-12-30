import { ProjectCover } from "@/components/ProjectCover";
import Link from "next/link";
import { PROJECT_CATEGORY_LABELS, type Project } from "@/data/projects";
import { formatProjectMeta } from "@/lib/projects";
import s from "@/app/work/work.module.css";

// Editorial labels are local to Work. Full credits remain on the project pages.
const labels: Record<string, string> = {
  "lucent-ziaire-williams": "LUCENT — Ziaire Williams",
  "lamborghini-aventador": "Lamborghini Aventador",
  "morten-artbat-hollow": "MORTEN & ARTBAT — Hollow",
  "sam-asghari-forge": "Forge — Sam Asghari",
  "estate-in-palma-de-mallorca-spain": "Engel & Völkers — Mallorca",
  "new-video-for-nuvola-capitanio": "London’s Most Unique Penthouse",
  "artbat-braev-humans": "ARTBAT ft. Braev — Humans",
  "morten-artbat-culture": "MORTEN & ARTBAT — Culture",
  "sandy-aouad-beauty-of-poverty": "Beauty of Poverty",
};

function cardTitle(project: Project) {
  if (labels[project.slug]) return labels[project.slug];
  const client = formatProjectMeta(project);
  if (!client || client === "Original" || project.title.toLowerCase().includes(client.toLowerCase())) {
    return project.title;
  }
  return `${client} — ${project.title}`;
}

export function ProjectCard({ project, from, index }: {
  project: Project;
  from: string;
  index: number;
}) {
  const origin = from === "work" ? from : "filter-" + from;
  return (
    <article id={`card-${project.slug}`}>
      <Link href={`/work/${project.slug}?from=${origin}`} prefetch={false} className={s.project}>
        <div className={s.cover}>
          <ProjectCover
            src={project.thumbnail}
            alt=""
            fill
            unoptimized={project.preservePoster}
            style={project.preservePoster ? { objectFit: "contain", backgroundColor: "#000" } : undefined}
            sizes="(max-width: 680px) 90vw, (min-width: 1790px) 806px, 45vw"
            loading={index < 2 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        </div>
        <div className={s.caption}>
          <h2>{cardTitle(project)}</h2>
          <span>{PROJECT_CATEGORY_LABELS[project.category]}</span>
        </div>
      </Link>
    </article>
  );
}
