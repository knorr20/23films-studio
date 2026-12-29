"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { services } from "@/data/services";
import { ChevronLeft, LayoutGrid } from "lucide-react";

// All destinations come from the site, never from a supplied URL.
function destination(from: string | null, slug: string) {
  if (from === "selected") return ["/#selected-" + slug, "Selected work"];
  if (from === "showreel") return ["/", "Home"];
  const source = services.find(s => s.id === from);
  if (source?.detailHref) return [source.detailHref + "#film-" + slug, source.title];
  const item = services.find(s => "catalog-" + s.id === from);
  if (item) return ["/services#" + item.id, "Services · " + item.title];
  const filter = from?.startsWith("filter-") ? from.slice(7) : null;
  if (filter && ["music-video", "commercial", "narrative"].includes(filter)) {
    return ["/work?category=" + filter + "#card-" + slug, "Work · " + filter.replace("-", " ")];
  }
  return ["/work" + (from === "work" ? "#card-" + slug : ""), "All work"];
}

export default function ProjectReturn({ slug, gridClass }: { slug: string; gridClass?: string }) {
  const from = useSearchParams().get("from");
  const [href, label] = destination(from ?? (gridClass ? "work" : null), slug);
  if (gridClass) {
    return (
      <Link replace href={href} aria-label={label} className={gridClass}>
        <LayoutGrid size={14} strokeWidth={0} fill="currentColor" aria-hidden />
        <span>{label}</span>
      </Link>
    );
  }
  return (
    <Link replace href={href} className="text-nav inline-flex min-h-11 items-center gap-2 text-text-muted hover:text-text">
      <ChevronLeft className="shrink-0" size={17} aria-hidden="true" />
      <span className="sr-only">Back to </span>{label}
    </Link>
  );
}
