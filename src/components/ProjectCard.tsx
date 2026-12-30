import { ProjectCover } from "@/components/ProjectCover";
import Link from "next/link";
import { PROJECT_CATEGORY_LABELS, type Project } from "@/data/projects";
import { formatProjectMeta } from "@/lib/projects";
import home from "@/app/home.module.css";
import s from "@/app/work/work.module.css";

// Home and Work use the same editorial labels. Full credits remain on the project pages.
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
  const selected = from === "selected";
  const origin = selected || from === "work" ? from : "filter-" + from;
  const styles = selected ? home : s;
  const title = cardTitle(project);
  const category = PROJECT_CATEGORY_LABELS[project.category];

  const card = (
    <Link
      id={selected ? `selected-${project.slug}` : undefined}
      href={`/work/${project.slug}?from=${origin}`}
      prefetch={false}
      className={styles.project}
    >
      <div className={selected ? home.crop : s.cover}>
        <ProjectCover
          src={project.thumbnail}
          alt=""
          fill
          unoptimized={project.preservePoster}
          style={project.preservePoster ? { objectFit: "contain", backgroundColor: "#000" } : undefined}
          sizes={selected
            ? "(max-width: 680px) 90vw, (max-width: 1020px) 46vw, (min-width: 1790px) 540px, 31vw"
            : "(max-width: 680px) 90vw, (min-width: 1790px) 806px, 45vw"}
          loading={index < (selected ? 3 : 2) ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
        />
      </div>
      <div className={styles.caption}>
        {selected ? <h3>{title}</h3> : <h2>{title}</h2>}
        {selected ? <p>{category}</p> : <span>{category}</span>}
      </div>
    </Link>
  );

  return selected ? card : <article id={`card-${project.slug}`}>{card}</article>;
}
