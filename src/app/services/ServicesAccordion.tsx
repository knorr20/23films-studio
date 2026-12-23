"use client";

import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import styles from "./services-index.module.css";

export default function ServicesAccordion({ children }: { children: ReactNode }) {
  const list = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const items = Array.from(list.current!.querySelectorAll("details"));
    function restore() {
      const id = location.hash.slice(1);
      const selected = items.find(item => item.id === id);
      if (id && !selected && id !== "all-services") return;
      items.forEach((item, index) => {
        item.open = selected ? item === selected : !id && index === 0;
      });
      if (selected) {
        selected.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    restore();
    window.addEventListener("hashchange", restore);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  function select(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const item = event.target.closest("summary")?.parentElement;
    if (!(item instanceof HTMLDetailsElement)) return;
    event.preventDefault();
    const expand = !item.open;
    for (const other of event.currentTarget.querySelectorAll("details")) {
      other.open = expand && other === item;
    }
    // Keep the router's history entry. Browsing the list doesn't add extra Back steps.
    window.history.replaceState(null, "", expand ? "#" + item.id : "#all-services");
    if (!expand) return;
    const { top, bottom } = item.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(item).scrollMarginTop);
    if (top < inset || bottom > window.innerHeight) {
      item.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }
  return (
    <section ref={list} id="all-services" className={styles.listing}
      aria-label="Production services" onClick={select}>
      {children}
    </section>
  );
}
