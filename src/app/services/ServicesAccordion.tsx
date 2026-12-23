"use client";

import type { MouseEvent, ReactNode } from "react";
import styles from "./services-index.module.css";

// Native details handles Enter, Space and no-JS navigation. Only intervene
// when closing the previous panel would leave the selection out of view.
function revealSelection(event: MouseEvent<HTMLElement>) {
  if (event.defaultPrevented || !(event.target instanceof Element)) return;
  const item = event.target.closest("summary")?.parentElement;
  if (!(item instanceof HTMLDetailsElement) || item.open) return;

  // Fallback for browsers without exclusive <details name> groups.
  for (const other of event.currentTarget.querySelectorAll<HTMLDetailsElement>(
    "details[open]",
  )) {
    if (other !== item) other.open = false;
  }

  requestAnimationFrame(() => {
    if (!item.isConnected || !item.open) return;
    const { top, bottom } = item.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(item).scrollMarginTop) || 0;
    if (top < inset || bottom > window.innerHeight) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      item.scrollIntoView({
        block: "start",
        behavior: reduced ? "instant" : "smooth",
      });
    }
  });
}

export default function ServicesAccordion({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section
      className={styles.listing}
      aria-label="Production services"
      onClick={revealSelection}
    >
      {children}
    </section>
  );
}
