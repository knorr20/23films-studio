import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import s from "@/app/work/work.module.css";

export function ProjectGrid({ projects, from }: { projects: Project[]; from: string }) {
  return (
    <div className={s.grid}>
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} from={from} project={project} index={index} />
      ))}
    </div>
  );
}
