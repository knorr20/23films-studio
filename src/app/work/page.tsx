import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectGrid } from "@/components/ProjectGrid";
import { WorkFilters } from "@/components/WorkFilters";
import { ContactCta } from "@/components/ContactCta";
import { WorkShowreel } from "./WorkShowreel";
import { vimeoPublications } from "@/data/vimeo-metadata";
import frame from "../home.module.css";
import s from "./work.module.css";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/projects";
import { getProjectsByCategory } from "@/lib/projects";
import { absoluteUrl, createPageMetadata, pageSeo } from "@/lib/seo";

interface WorkPageProps {
  searchParams: Promise<{ category?: string }>;
}

function parseCategory(param?: string): ProjectCategory | "all" {
  if (param && PROJECT_CATEGORIES.includes(param as ProjectCategory)) {
    return param as ProjectCategory;
  }
  return "all";
}

export async function generateMetadata({
  searchParams,
}: WorkPageProps): Promise<Metadata> {
  const params = await searchParams;

  if (params.category) {
    return {
      ...createPageMetadata(pageSeo.work),
      robots: { index: false, follow: true },
      alternates: { canonical: absoluteUrl("/work") },
    };
  }

  return createPageMetadata(pageSeo.work);
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const params = await searchParams;
  const category = parseCategory(params.category);

  return <Portfolio category={category} />;
}

function Portfolio({ category }: { category: ProjectCategory | "all" }) {
  const slug = "showreel-2027";
  const { vimeoId, durationSeconds } = vimeoPublications[slug];
  const duration = [Math.floor(durationSeconds / 60), durationSeconds % 60]
    .map(n => String(n).padStart(2, "0")).join(":");
  return (
    <>
      <section className={frame.site} aria-labelledby="work-title">
        <div className={frame.wrap}>
          <div className={s.heading}>
            <h1 id="work-title" className="text-display">Work</h1>
            <WorkShowreel slug={slug} vimeoId={vimeoId} duration={duration} />
          </div>
          <Suspense fallback={<div className="h-12" />}>
            <WorkFilters active={category} />
          </Suspense>
          <ProjectGrid from={category === "all" ? "work" : category} projects={getProjectsByCategory(category)} />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
