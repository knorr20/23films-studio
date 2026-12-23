"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import s from "./home.module.css";

const sections = ["work", "services", "contact"];
const navigation = [
  ["#work", "Work"],
  ["#services", "Services"],
  ["/about", "About"],
  ["#contact", "Contact"],
];

export function ProjectButton({ beforeOpen }: { beforeOpen?: () => void }) {
  return (
    <button
      className={s.under}
      type="button"
      aria-haspopup="dialog"
      aria-controls="brief"
      onClick={() => {
        beforeOpen?.();
        document.querySelector<HTMLDialogElement>("#brief")?.showModal();
      }}
    >
      Start a project
    </button>
  );
}

export function HomeNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 821px)");
    const reset = () => setOpen(false);
    const mark = document.getElementById("signature");
    const blocks = sections.map((id) => document.getElementById(id));
    function update() {
      setScrolled(window.scrollY > 30);
      setCompact(!!mark && mark.getBoundingClientRect().bottom < 55);
      const current = blocks
        .filter((el) => el && el.getBoundingClientRect().top < innerHeight * 0.4)
        .at(-1);
      setActive(current ? "#" + current.id : "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    desktop.addEventListener("change", reset);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      desktop.removeEventListener("change", reset);
    };
  }, []);

  return (
    <header
      className={s.mast}
      data-open={open}
      data-scrolled={scrolled}
      data-compact={compact}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
        if (e.key === "Tab") {
          const last = e.currentTarget.querySelector<HTMLButtonElement>('[aria-controls="brief"]');
          if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            menu.current?.focus();
          } else if (e.shiftKey && document.activeElement === menu.current) {
            e.preventDefault();
            last?.focus();
          }
        }
      }}
    >
      <div className={`${s.wrap} ${s.navBar}`}>
        <button
          className={s.hamburger}
          type="button"
          ref={menu}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="nav"
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
        <nav aria-label="Main" id="nav">
          {navigation.map(([href, title]) => (
            <a
              href={href}
              key={href}
              onClick={() => setOpen(false)}
              aria-current={active === href ? "location" : undefined}
            >
              {title}
            </a>
          ))}
        </nav>
        <a
          href="#home"
          className={s.logo}
          onClick={() => setOpen(false)}
          aria-label="23 Films home"
        >
          <Image src="/logo.png" width={54} height={52} alt="23 Films" unoptimized />
        </a>
        <ProjectButton beforeOpen={() => setOpen(false)} />
      </div>
    </header>
  );
}

const offerings = [
  ["commercial-video-production", "Commercial & Brand Films", "sea"],
  ["fashion-sports-campaign-production", "Fashion & Sports Campaigns", "filmstrip"],
  ["music-video-production", "Music Videos", "spiral"],
  ["automotive-video-production", "Automotive", "gt3"],
  ["film-episodic-production", "Film & Episodic", "staircase"],
];

export function HomeServices() {
  const [active, setActive] = useState(0);
  return (
    <section className={`${s.services} ${s.ruled}`} id="services" aria-labelledby="serviceTitle">
      <div className={s.bar}>
        <h2 id="serviceTitle">Services</h2>
        <Link href="/services" className={s.under}>
          All services
        </Link>
      </div>
      <div className={s.serviceGrid}>
        <div className={s.serviceImage} aria-hidden="true">
          {offerings.map(([, , image], i) => (
            <Image
              key={image}
              src={`/home/${image}.webp`}
              alt=""
              fill
              unoptimized
              data-active={i === active}
            />
          ))}
        </div>
        <div className={s.serviceList}>
          {offerings.map(([slug, title], i) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              prefetch={false}
              data-active={active === i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              {title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectBrief() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  function draft() {
    const el = form.current;
    if (!el) return;
    const data = new FormData(el);
    const read = (key: string) => String(data.get(key) || "").trim();
    const note = el.elements.namedItem("note") as HTMLTextAreaElement;
    note.setCustomValidity(read("note") ? "" : "Tell us a little about your project.");
    if (!el.reportValidity()) return;
    const extras = [
      read("timing") && "Timeline — " + read("timing"),
      read("budget") && "Budget — " + read("budget"),
    ]
      .filter(Boolean)
      .join("\n");
    return ["Hi 23 Films,", read("note"), extras, "Reply to " + read("email")]
      .filter(Boolean)
      .join("\n\n");
  }

  async function copy() {
    const body = draft();
    if (!body) return;
    try {
      await navigator.clipboard.writeText(body);
      setStatus("Brief copied. Paste it into an email to " + siteConfig.email + ".");
    } catch {
      setStatus(body);
    }
  }

  return (
    <dialog
      id="brief"
      className={s.modal}
      aria-labelledby="briefTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onClose={(e) => {
        setStatus("");
        e.currentTarget.scrollTop = 0;
      }}
    >
      <div className={s.formContainer}>
        <div className={s.dialogTop}>
          <span>23 Films &nbsp; / &nbsp; Los Angeles</span>
          <button
            className={s.close}
            aria-label="Close inquiry"
            type="button"
            onClick={(e) => e.currentTarget.closest("dialog")?.close()}
          >
            <X size={26} strokeWidth={1.4} />
          </button>
        </div>
        <h2 id="briefTitle">Start a project</h2>
        <p>
          A few lines are enough to start. We’ll put your brief into an email for you to review and
          send.
        </p>
        <form
          ref={form}
          onInput={() => setStatus("")}
          onSubmit={(e) => {
            e.preventDefault();
            const body = draft();
            if (!body) return;
            window.location.href = `mailto:${siteConfig.email}?subject=New%20project%20inquiry&body=${encodeURIComponent(body)}`;
            setStatus(
              "Review and send the draft in your email app. If it didn’t open, copy your brief and email us directly.",
            );
          }}
        >
          <label>
            Your email
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@company.com"
              maxLength={150}
            />
          </label>
          <label>
            Project brief
            <textarea
              required
              name="note"
              placeholder="What are you planning, and where will it run?"
              rows={3}
              maxLength={900}
              onInput={(e) => e.currentTarget.setCustomValidity("")}
            />
          </label>
          <div className={s.formRow}>
            <label>
              Timeline <span>(optional)</span>
              <input name="timing" placeholder="Shoot or launch date" maxLength={70} />
            </label>
            <label>
              Budget <span>(optional)</span>
              <input name="budget" placeholder="Range or undecided" maxLength={65} />
            </label>
          </div>
          <div className={s.actions}>
            <button type="submit" className={s.send}>
              Open email draft
            </button>
            <button type="button" className={s.copy} onClick={copy}>
              Copy brief
            </button>
          </div>
          <p role="status">{status}</p>
          <a className={s.direct} href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </form>
      </div>
    </dialog>
  );
}
