"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { VimeoPlayer } from "./VimeoPlayer";
import s from "@/app/home.module.css";

function Signature() {
  const film = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<"starting" | "playing" | "still">("starting");

  function play(video: HTMLVideoElement) {
    if (!video.paused) return;
    if (!video.hasAttribute("src")) video.src = "/home/mark.mp4";
    video.muted = true;
    video.currentTime = 0;
    video.play().catch(() => setPhase("still"));
  }

  useEffect(() => {
    const video = film.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      video.pause();
      setPhase("still");
    };
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (reduce.matches || document.hidden || location.hash || connection?.saveData) {
      stop();
    } else {
      play(video);
    }
    const timeout = setTimeout(() => {
      if (video.readyState < 2) stop();
    }, 1500);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(video.parentElement!);
    reduce.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      reduce.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, []);

  return (
    <button
      id="signature"
      className={s.signature}
      type="button"
      data-phase={phase}
      onClick={() => play(film.current!)}
      aria-label="Replay 23 Films logo animation"
    >
      <span className={s.aperture}>
        <Image src="/home/mark.webp" width={1688} height={1080} alt="" unoptimized priority />
        <video
          ref={film}
          width={800}
          height={512}
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          onPlaying={() => setPhase("playing")}
          onEnded={() => setPhase("still")}
          onError={() => setPhase("still")}
        />
      </span>
    </button>
  );
}

export function Hero({
  vimeoId,
  duration,
  slug,
}: {
  vimeoId: string;
  duration: string;
  slug: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <section className={s.home} id="home" aria-labelledby="mainTitle">
      <div className={s.identity}>
        <Signature />
        <h1 id="mainTitle">
          <span className="sr-only">23 Films — </span>Independent Production Company{" "}
          <span className={s.location}>Los Angeles</span>
        </h1>
        <div className={s.heroActions}>
          <button
            className={s.playReel}
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              dialog.current?.showModal();
              setPlaying(true);
            }}
          >
            <span className={s.disc}>
              <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6 3.8a.85.85 0 0 1 1.28-.74l13.62 8.2a.86.86 0 0 1 0 1.48l-13.62 8.2A.85.85 0 0 1 6 20.2Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            Watch Showreel <span className={s.time}>{duration}</span>
          </button>
          <button type="button" className={s.workCue} aria-label="Scroll to selected work"
            onClick={() => {
              const work = document.getElementById("work");
              work?.focus({ preventScroll: true });
              work?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
            }}>
            <ChevronDown className={s.chevron} aria-hidden size={26} strokeWidth={1.3} />
            <span className={s.workLabel}>
              <span>Selected </span>Work
              <ArrowDown aria-hidden size={20} strokeWidth={1.45} />
            </span>
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        className={s.modal}
        aria-label="23 Films showreel"
        onClose={() => setPlaying(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={s.cinema}>
          <div className={s.dialogTop}>
            <p>23 Films &nbsp; / &nbsp; Showreel</p>
            <button
              className={s.close}
              type="button"
              aria-label="Close showreel"
              onClick={() => dialog.current?.close()}
            >
              <X size={26} strokeWidth={1.4} />
            </button>
          </div>
          {playing && <VimeoPlayer vimeoId={vimeoId} autoPlay title="23 Films Showreel" />}
          <div className={s.dialogBottom}>
            <Link href={`/work/${slug}?from=showreel`}>View showreel page</Link>
            <Link className={s.under} href="/contact" onClick={() => dialog.current?.close()}>Start a project</Link>
          </div>
        </div>
      </dialog>
    </section>
  );
}
