"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Play, X } from "lucide-react";
import { VimeoPlayer } from "@/components/VimeoPlayer";

interface VideoPreviewProps {
  title: string;
  vimeoId: string;
  vimeoHash?: string;
  duration?: string;
  children: ReactNode;
}

export function VideoPreview({
  title,
  vimeoId,
  vimeoHash,
  duration,
  children,
}: VideoPreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [playing]);

  return (
    <>
      <button
        type="button"
        className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-bg-elevated text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        aria-label={`Play ${title}`}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setPlaying(true);
        }}
      >
        {children}
        <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-black/70 to-transparent p-5 pt-12 md:p-7 md:pt-16">
          <span className="grid size-11 place-items-center rounded-full border border-white/80 transition-colors group-hover:bg-white group-hover:text-black">
            <Play size={16} className="ml-0.5" strokeWidth={1.5} aria-hidden />
          </span>
          <span className="text-nav tabular-nums">{duration}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="m-auto w-[min(94vw,145dvh,1440px)] max-w-none bg-transparent text-text backdrop:bg-black/95"
        onClose={() => setPlaying(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-nav">{title}</p>
          <button
            type="button"
            aria-label="Close video"
            className="grid size-11 shrink-0 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2"
            onClick={() => dialog.current?.close()}
          >
            <X size={25} strokeWidth={1.4} aria-hidden />
          </button>
        </div>
        {playing && (
          <VimeoPlayer
            vimeoId={vimeoId}
            vimeoHash={vimeoHash}
            title={title}
            autoPlay
          />
        )}
      </dialog>
    </>
  );
}
