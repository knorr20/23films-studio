"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { ProjectCover } from "./ProjectCover";
import { VimeoPlayer } from "./VimeoPlayer";

// For project pages with an inline video, keep the site cover until Play.
export function PosterPlayer({ poster, ...video }: {
  poster: string;
  title: string;
  vimeoId: string;
  vimeoHash?: string;
}) {
  const [playing, setPlaying] = useState(false);
  if (playing) return <VimeoPlayer {...video} autoPlay />;
  return (
    <button
      type="button"
      aria-label={`Play ${video.title}`}
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-black text-white focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      <ProjectCover src={poster} alt="" fill priority sizes="(min-width: 1536px) 1440px, 93vw" />
      <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-full border border-white/80 bg-black/40 transition-colors group-hover:bg-white group-hover:text-black md:bottom-7 md:left-7">
        <Play size={16} className="ml-0.5" fill="currentColor" strokeWidth={0} aria-hidden />
      </span>
    </button>
  );
}
