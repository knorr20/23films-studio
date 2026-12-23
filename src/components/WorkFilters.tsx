"use client";

import { useRouter, useSearchParams } from "next/navigation";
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
    <div className="grid grid-cols-2 justify-items-start gap-x-4 gap-y-1 border-b border-border pb-5 min-[520px]:flex min-[520px]:flex-wrap min-[520px]:gap-x-6 md:gap-x-8 md:pb-6">
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => setFilter(filter.value)}
            className={`inline-flex min-h-11 min-w-11 items-end justify-center pb-3 text-nav transition-colors lg:min-h-0 lg:min-w-0 ${
              isActive
                ? "border-b border-text text-text"
                : "border-b border-transparent text-text-muted hover:text-text"
            }`}
            aria-pressed={isActive}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
