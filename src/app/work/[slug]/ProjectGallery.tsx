"use client";

import { ProjectCover } from "@/components/ProjectCover";
import { Suspense, useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, LayoutGrid, Play, X } from "lucide-react";
import ProjectReturn from "@/components/ProjectReturn";
import type { Project } from "@/data/projects";

type Adjacent = Pick<Project, "title" | "slug"> | null;
const shortName = (item: NonNullable<Adjacent>) => item.title.match(/"([^"]+)"$/)?.[1] ?? item.title;
type Metadata = NonNullable<Project["stillsMetadata"]>;
type Props = {
  gallery: NonNullable<Project["gallery"]>;
  seconds: number;
  project: Project;
  images: string[];
  metadata: Metadata;
  prev: Adjacent;
  next: Adjacent;
};
const sizes =
  "(min-width: 1580px) 414px, (min-width: 1101px) 29vw, (min-width: 1000px) and (orientation: landscape) 29vw, (min-width: 720px) 47vw, (min-width: 496px) 444px, 89vw";
const landscapeSizes =
  "(min-width: 1580px) 833px, (min-width: 1101px) 53vw, (min-width: 1000px) and (orientation: landscape) 53vw, (min-width: 720px) 92vw, (min-width: 496px) 444px, 89vw";
const pad = (n: number) => String(n).padStart(2, "0");

function Still({
  src,
  metadata,
  index,
  large = false,
  slotSizes = sizes,
}: {
  src: string;
  metadata: Metadata;
  index: number;
  large?: boolean;
  slotSizes?: string;
}) {
  const [fallback, setFallback] = useState(false);
  const nativeWidth = metadata.widthByIndex?.[index] ?? metadata.width;
  const widths = metadata.avifWidths?.map((w) => Math.min(w, nativeWidth));
  return (
    <picture>
      {!fallback && widths?.length ? (
        <source
          type="image/avif"
          sizes={large ? undefined : slotSizes}
          srcSet={(large ? widths.slice(-1) : widths)
            .map((w) => src.replace(/\.webp$/, "-" + w + ".avif") + (large ? "" : " " + w + "w"))
            .join(", ")}
        />
      ) : null}
      <Image
        unoptimized
        src={src}
        width={nativeWidth}
        height={metadata.heightByIndex?.[index] ?? metadata.height}
        alt={metadata.alt[index]}
        loading={large || index === 0 ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFallback(true)}
      />
    </picture>
  );
}

function Pager({
  current,
  total,
  step,
  move,
}: {
  current: number;
  total: number;
  step: number;
  move: (dir: number) => void;
}) {
  const label = step === 1 ? "still" : "stills";
  return (
    <div className="film-gallery__paging">
      <button aria-label={"Previous " + label} onClick={() => move(-1)}>
        <ChevronLeft aria-hidden />
      </button>
      <span className="film-gallery__counter" aria-live="polite" aria-atomic="true">
        <span>
          {pad(current + 1)}
          {step === 2 && current + 1 < total && <span className="film-gallery__second">–{pad(current + 2)}</span>}
        </span>
        <span className="film-gallery__slash">/</span>
        {pad(total)}
      </span>
      <button aria-label={"Next " + label} onClick={() => move(1)}>
        <ChevronRight aria-hidden />
      </button>
    </div>
  );
}

function useSwipe(move: (dir: number) => void) {
  const start = useRef<[number, number] | null>(null);
  const ignoreUntil = useRef(0);
  return {
    onTouchStart(e: TouchEvent) {
      const t = e.touches[0];
      start.current =
        e.touches.length === 1 && (window.visualViewport?.scale ?? 1) <= 1
          ? [t.clientX, t.clientY]
          : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd(e: TouchEvent) {
      const pos = start.current;
      start.current = null;
      if (!pos) return;
      const dx = e.changedTouches[0].clientX - pos[0];
      const dy = e.changedTouches[0].clientY - pos[1];
      if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.4)) {
        ignoreUntil.current = performance.now() + 320;
        move(dx < 0 ? 1 : -1);
      }
    },
    onClickCapture(e: React.MouseEvent) {
      if (performance.now() < ignoreUntil.current && e.detail) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
  };
}

function WatchLabel({ kind, duration }: { kind: string; duration: string }) {
  return (
    <>
      <span className="film-gallery__disc">
        <Play size={13} fill="currentColor" strokeWidth={0} aria-hidden />
      </span>
      <span>
        <span className="film-gallery__verb">Watch </span>
        {kind}
      </span>
      <span className="film-gallery__dash" />
      <span className="film-gallery__duration">{duration}</span>
    </>
  );
}

export function ProjectGallery({ gallery, seconds, project, images, metadata, prev, next }: Props) {
  const { kind, ratio } = gallery;
  const spreads = gallery.layout === "spreads";
  const landscape = gallery.layout === "landscape";
  const duration = pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60);
  const watchLabel = "Watch " + kind + ", " + seconds + " seconds";
  const [columns, setColumns] = useState(landscape ? 1 : 2);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"stills" | "player" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = useRef<HTMLDivElement>(null);
  const first = index - (index % columns);
  const [description, credit = ""] = project.description.split("\n\n");
  const player = new URL("https://player.vimeo.com/video/" + project.vimeoId);
  player.search = "autoplay=1&dnt=1&title=0&byline=0&portrait=0&transparent=0";
  if (project.vimeoHash) player.searchParams.set("h", project.vimeoHash);

  useEffect(() => {
    if (landscape) {
      setColumns(1);
      return;
    }
    const media = matchMedia(spreads ? "(min-width: 720px)" : "(min-width: 1000px) and (orientation: landscape), (min-width: 1101px)");
    const sync = () => setColumns(media.matches ? 2 : 1);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [spreads, landscape]);

  const move = useCallback(
    (dir: number) => {
      setIndex((current) => {
        const stride = mode === "stills" ? 1 : columns;
        const pages = Math.ceil(images.length / stride);
        return ((Math.floor(current / stride) + dir + pages) % pages) * stride;
      });
    },
    [columns, images.length, mode],
  );
  const swipe = useSwipe(move);
  useEffect(() => {
    function arrows(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented || mode === "player") return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (document.querySelector('header[data-open="true"]')) return;
      e.preventDefault();
      const refocus = photos.current?.contains(document.activeElement);
      move(e.key === "ArrowLeft" ? -1 : 1);
      if (refocus)
        requestAnimationFrame(() =>
          photos.current
            ?.querySelector<HTMLButtonElement>("button:not([hidden])")
            ?.focus({ preventScroll: true }),
        );
    }
    document.addEventListener("keydown", arrows);
    return () => document.removeEventListener("keydown", arrows);
  }, [mode, move]);

  const openPlayer = () => {
    dialog.current?.showModal();
    setMode("player");
  };

  return (
    <article
      className="film-gallery__page"
      data-project={project.slug}
      data-kind={kind}
      data-layout={gallery.layout}
      style={
        {
          "--player-ratio": ratio,
          "--still-ratio": metadata.width / metadata.height,
        } as React.CSSProperties
      }
    >
      {!spreads && !landscape && (
        <button className="film-gallery__poster" aria-label={watchLabel} aria-haspopup="dialog" onClick={openPlayer}>
          <ProjectCover src={project.thumbnail} sizes="92vw" unoptimized alt={project.title} fill />
          <span className="film-gallery__poster-action">
            <WatchLabel kind={kind} duration={duration} />
          </span>
        </button>
      )}
      <div className="film-gallery__film">
        <div className="film-gallery__copy">
          <p className="film-gallery__eyebrow">{gallery.eyebrow ?? project.subtitle}</p>
          <h1>{gallery.heading ?? project.title}</h1>
          <p className="film-gallery__synopsis">{description}</p>
          <p className="film-gallery__credit">{credit.replace(", ", ",\n")}</p>
          <button
            className="film-gallery__watch"
            aria-label={watchLabel}
            aria-haspopup="dialog"
            onClick={openPlayer}
          >
            <WatchLabel kind={kind} duration={duration} />
          </button>
        </div>
        <section className="film-gallery__gallery" aria-label="Film stills" aria-roledescription="carousel">
          <div className="film-gallery__photos" data-solo={columns === 2 && first === images.length - 1} ref={photos} {...swipe}>
            {images.map((src, i) => (
              <button
                className="film-gallery__photo"
                key={src}
                hidden={i < first || i >= first + columns}
                aria-label={"Enlarge still " + (i + 1) + " of " + images.length}
                aria-haspopup="dialog"
                onClick={() => {
                  setIndex(i);
                  dialog.current?.showModal();
                  setMode("stills");
                }}
              >
                <Still src={src} metadata={metadata} index={i} slotSizes={landscape ? landscapeSizes : sizes} />
              </button>
            ))}
          </div>
          <div className="film-gallery__controls">
            <h2>Film stills</h2>
            <Pager current={first} total={images.length} step={columns} move={move} />
          </div>
        </section>
      </div>
      <nav className="film-gallery__projects" aria-label="Project navigation">
        {prev ? (
          <Link href={"/work/" + prev.slug} aria-label={"Previous project, " + prev.title}>
            <ChevronLeft aria-hidden />
            <span>{shortName(prev)}</span>
          </Link>
        ) : (
          <span />
        )}
        <Suspense
          fallback={
            <Link className="film-gallery__all" href={"/work#card-" + project.slug} aria-label="All work">
              <LayoutGrid size={14} fill="currentColor" strokeWidth={0} aria-hidden />
              <span>All work</span>
            </Link>
          }
        >
          <ProjectReturn slug={project.slug} gridClass="film-gallery__all" />
        </Suspense>
        {next ? (
          <Link href={"/work/" + next.slug} aria-label={"Next project, " + next.title}>
            <span>{shortName(next)}</span>
            <ChevronRight aria-hidden />
          </Link>
        ) : (
          <span />
        )}
      </nav>
      <dialog
        ref={dialog}
        className="film-gallery__viewer"
        data-mode={mode}
        aria-label={mode === "player" ? project.title + " " + kind : "Film stills"}
        onClose={() => {
          if (mode === "stills")
            photos.current?.querySelectorAll("button")[index]?.focus({ preventScroll: true });
          setMode(null);
        }}
      >
        <div className="film-gallery__stage">
          <button
            className="film-gallery__close"
            aria-label={mode === "player" ? "Close " + kind : "Close viewer"}
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </button>
          {mode === "stills" && (
            <>
              <div className="film-gallery__frame" {...swipe}>
                <Still key={index} src={images[index]} index={index} metadata={metadata} large />
              </div>
              <Pager current={index} total={images.length} step={1} move={move} />
            </>
          )}
          {mode === "player" && (
            <>
              <iframe
                className="film-gallery__screen"
                src={player.href}
                title={kind === "teaser" ? project.title + " — Teaser" : project.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a
                className="film-gallery__vimeo"
                href={"https://vimeo.com/" + project.vimeoId + (project.vimeoHash ? "/" + project.vimeoHash : "")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on Vimeo
              </a>
            </>
          )}
        </div>
      </dialog>
    </article>
  );
}
