"use client";

import { useRouter, useSearchParams } from "next/navigation";
import s from "@/app/work/work.module.css";
import type { ProjectCategory } from "@/data/projects";

const filters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "commercial", label: "Commercial" },
  { value: "music-video", label: "Music Video" },
  { value: "narrative", label: "Narrative" },
];

interface WorkFiltersProps {
  active: ProjectCategory | "all";
}

export function WorkFilters({ active }: WorkFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const setFilter = (value: ProjectCategory | "all") => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }
    const query = params.toString();
    router.push(query ? `/work?${query}` : "/work", { scroll: false });
  };

  return (
    <div role="group" aria-label="Filter projects" className={s.filters}>
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => setFilter(filter.value)}
            aria-pressed={isActive}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
