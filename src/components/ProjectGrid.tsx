import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ScrollReveal";

interface ProjectGridProps {
  projects: Project[];
  from?: string;
  showMetaBelow?: boolean;
  className?: string;
}

export function ProjectGrid({
  projects,
  from,
  showMetaBelow = true,
  className,
}: ProjectGridProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 ${className ?? "gap-0.5"}`}
    >
      {projects.map((project, index) => (
        <ScrollReveal
          key={project.slug}
          delay={index % 2 === 0 ? 0 : 100}
          className={project.wide ? "md:col-span-2" : undefined}
        >
          <ProjectCard from={from} project={project} showMetaBelow={showMetaBelow} />
        </ScrollReveal>
      ))}
    </div>
  );
}
