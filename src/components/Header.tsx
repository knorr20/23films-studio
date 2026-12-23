"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import s from "@/app/home.module.css";

const pages = [
  ["/", "Home"], ["/work", "Work"], ["/services", "Services"],
  ["/about", "About"], ["/contact", "Contact"],
] as const;

// Back may restore the scroll while only the shorter project page is mounted.
// Save the originating card on this history entry and restore it after the list mounts.
function useProjectScroll(path: string) {
  const returning = useRef<{ path: string; id: string; y: number } | null>(null);
  useEffect(() => {
    function noteCard(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href^="/work/"]');
      const card = link?.closest('[id^="selected-"], [id^="card-"], [id^="film-"]');
      if (!card) return;
      const filmsCard = { path: location.pathname, id: card.id, y: window.scrollY };
      history.replaceState({ ...history.state, filmsCard }, "");
    }
    function remember(event: PopStateEvent) {
      returning.current = event.state?.filmsCard ?? null;
    }
    document.addEventListener("click", noteCard, true);
    window.addEventListener("popstate", remember);
    return () => {
      document.removeEventListener("click", noteCard, true);
      window.removeEventListener("popstate", remember);
    };
  }, []);
  useLayoutEffect(() => {
    const saved = returning.current;
    returning.current = null;
    if (!saved || location.pathname !== saved.path) return;
    const frame = requestAnimationFrame(() => {
      const card = document.getElementById(saved.id);
      if (!card) return;
      window.scrollTo(0, saved.y);
      const box = card.getBoundingClientRect();
      if (box.bottom < 100 || box.top > innerHeight - 40) card.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [path]);
}

export function Header() {
  const path = usePathname();
  useProjectScroll(path);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setOpen(false);
    const mark = document.getElementById("signature");
    const desktop = matchMedia("(min-width: 901px)");
    function update() {
      setScrolled(window.scrollY > 30);
      setCompact(!mark || mark.getBoundingClientRect().bottom < 55);
    }
    function close() { setOpen(false); }
    function legacy() {
      if (location.pathname !== "/") return;
      if (location.hash === "#services") router.replace("/services");
      if (location.hash === "#contact") router.replace("/contact");
    }
    legacy();
    update();
    window.addEventListener("hashchange", legacy);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("hashchange", legacy);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      desktop.removeEventListener("change", close);
    };
  }, [path, router]);

  return (
    <header
      className={`${s.site} ${s.mast}`}
      data-open={open}
      data-scrolled={scrolled}
      data-compact={path !== "/" || compact}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") { setOpen(false); menu.current?.focus(); }
        if (e.key !== "Tab") return;
        if (e.shiftKey && e.target === menu.current) {
          e.preventDefault(); cta.current?.focus();
        } else if (!e.shiftKey && e.target === cta.current) {
          e.preventDefault(); menu.current?.focus();
        }
      }}
    >
      <div className={`${s.wrap} ${s.navBar}`}>
        <button ref={menu} type="button" className={s.hamburger} aria-controls="nav"
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <Link href="/" className={s.logo} aria-label="23 Films home"
          onClick={() => setOpen(false)}>
          <Image src="/logo.png" width={54} height={52} alt="23 Films" unoptimized />
        </Link>
        <nav id="nav" aria-label="Main">
          {pages.map(([href, label]) => (
            <Link key={href} href={href}
              aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <Link ref={cta} className={s.under} href="/contact" onClick={() => setOpen(false)}>
          Start a project
        </Link>
      </div>
    </header>
  );
}
