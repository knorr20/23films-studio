"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Play, X } from "lucide-react";
import { VimeoPlayer } from "@/components/VimeoPlayer";
import frame from "../home.module.css";
import s from "./work.module.css";

export function WorkShowreel({ slug, vimeoId, duration }: {
  slug: string;
  vimeoId: string;
  duration: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const close = () => dialog.current?.close();

  return (
    <>
      <button className={s.reel} type="button" aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setPlaying(true);
        }}>
        <span className={s.play}><Play size={12} strokeWidth={0} fill="currentColor" aria-hidden /></span>
        Watch Showreel
        <span className={s.duration}>{duration}</span>
      </button>
      <dialog ref={dialog} className={frame.modal} aria-label="23 Films showreel"
        onClose={() => setPlaying(false)}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className={frame.cinema}>
          <div className={frame.dialogTop}>
            <p>23 Films &nbsp; / &nbsp; Showreel</p>
            <button className={frame.close} type="button" aria-label="Close showreel" onClick={close}>
              <X size={26} strokeWidth={1.4} />
            </button>
          </div>
          {playing && <VimeoPlayer vimeoId={vimeoId} autoPlay title="23 Films Showreel" />}
          <div className={frame.dialogBottom}>
            <Link href={`/work/${slug}`} onClick={close}>View showreel page</Link>
            <Link className={frame.under} href="/contact" onClick={close}>Start a project</Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
