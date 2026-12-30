import { PosterPlayer } from "@/components/PosterPlayer";
import { Suspense } from "react";
import { GalleryStyles } from "./GalleryStyles";
import { ProjectGallery } from "./ProjectGallery";
import ProjectReturn from "@/components/ProjectReturn";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VimeoPlayer } from "@/components/VimeoPlayer";
import { ProjectStills } from "@/components/ProjectStills";
import { PROJECT_CATEGORY_LABELS } from "@/data/projects";
import { getVimeoPublication } from "@/data/vimeo-metadata";
import { getProjectSeoByPath } from "@/data/project-seo";
import { siteConfig } from "@/data/site";
import {
  getAdjacentProjects,
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/projects";
import {
  buildBreadcrumbJsonLd,
  buildVideoJsonLd,
  createPageMetadata,
  projectPageTitle,
  projectSeoDescription,
} from "@/lib/seo";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const path = `/work/${project.slug}`;
  const seo = getProjectSeoByPath(path);
  const title = seo?.title ?? projectPageTitle(project);
  const description =
    seo?.description ?? project.seoDescription ?? projectSeoDescription(project);

  return createPageMetadata({
    title,
    description,
    path,
    ogImage: project.thumbnail,
  });
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  const structuredData = [buildVideoJsonLd(project), buildBreadcrumbJsonLd(project)];
  const schema = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );

  const publication = getVimeoPublication(slug);
  if (project.gallery && publication && project.stills?.length && project.stillsMetadata) {
    return (
      <>
        {schema}
        <GalleryStyles />
        <ProjectGallery
          key={project.slug}
          project={project}
          gallery={project.gallery}
          seconds={publication.durationSeconds}
          images={project.stills}
          metadata={project.stillsMetadata}
          prev={prev && { slug: prev.slug, title: prev.title }}
          next={next && { slug: next.slug, title: next.title }}
        />
      </>
    );
  }

  return (
    <>
      {schema}
      <article className="section-padding pt-[calc(var(--header-offset)+12px)] md:pt-[calc(var(--header-offset)+22px)]">
        <div className="max-content">
          <div className="mb-3 min-h-11">
            <Suspense fallback={<Link className="text-nav inline-flex min-h-11 items-center" href="/work">All work</Link>}>
              <ProjectReturn slug={project.slug} />
            </Suspense>
          </div>
          {project.thumbnail.startsWith("/work/covers/") ? (
            <PosterPlayer
              key={project.slug}
              poster={project.thumbnail}
              vimeoId={project.vimeoId}
              vimeoHash={project.vimeoHash}
              title={project.title}
            />
          ) : (
            <VimeoPlayer
              vimeoId={project.vimeoId}
              vimeoHash={project.vimeoHash}
              title={project.title}
            />
          )}

          <div className="mt-12 max-w-3xl">
            <p className="text-caption mb-4">
              {project.client
                ? [project.client, PROJECT_CATEGORY_LABELS[project.category]]
                    .filter(Boolean)
                    .join(", ")
                : project.subtitle}
            </p>
            <h1 className="text-display text-[clamp(1.65rem,5vw,3.75rem)] leading-tight tracking-[0.035em]">
              {project.title}
            </h1>
            {project.subtitle && project.client && (
              <p className="mt-4 text-lg text-text-muted">{project.subtitle}</p>
            )}
            {project.description.split("\n\n").map((paragraph, index, paragraphs) => (
              <p
                key={index}
                className={`text-display max-w-xl text-sm leading-relaxed tracking-[0.08em] text-text-muted ${index === 0 ? "mt-8" : "mt-4"} ${paragraphs.length > 1 ? "text-balance" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {project.stills && project.stills.length > 0 && (
            <ProjectStills
              images={project.stills}
              metadata={project.stillsMetadata}
              title={project.title}
              fit={project.stillsFit}
              layout={project.stillsLayout}
            />
          )}

          <nav
            className="mt-16 flex flex-col justify-between gap-6 border-t border-border pt-8 sm:flex-row"
            aria-label="Project navigation"
          >
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className="inline-flex min-h-11 items-center text-nav text-text-muted transition-colors hover:text-text lg:min-h-0"
              >
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="inline-flex min-h-11 items-center text-nav text-text-muted transition-colors hover:text-text sm:justify-end sm:text-right lg:min-h-0"
              >
                {next.title} →
              </Link>
            ) : (
              <span />
            )}
          </nav>

          <p className="mt-12 text-nav">
            <Link href="/contact" className="link-arrow text-text-muted hover:text-text">
              Start a project with {siteConfig.name} →
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
