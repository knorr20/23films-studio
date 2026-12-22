import Link from "next/link";
import { ChevronDown, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex h-[100dvh] min-h-[600px] w-full items-center justify-center overflow-hidden bg-bg px-5 pt-[calc(5rem+env(safe-area-inset-top,0px))] sm:px-6 md:px-12">
      <div className="hero-fade mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <h1 className="flex flex-col items-center">
          <span className="mb-5 font-display text-[0.75rem] font-medium uppercase tracking-[0.28em] text-text md:mb-7 md:text-[0.8125rem] md:tracking-[0.34em]">
            23 Films
          </span>
          <span className="font-display font-medium uppercase text-text tracking-[0.06em] text-[clamp(2.4rem,11.2vw,2.875rem)] leading-[1.04] md:text-[clamp(4.25rem,8.2vw,8rem)] md:leading-[0.96] md:tracking-[0.08em]">
            <span className="block whitespace-nowrap">Independent</span>
            <span className="block whitespace-nowrap">Production</span>
            <span className="block whitespace-nowrap">Company</span>
          </span>
        </h1>
        <p className="mt-7 text-[0.75rem] uppercase leading-relaxed tracking-[0.18em] text-text-muted md:mt-9 md:text-[0.8125rem] md:tracking-[0.22em]">
          Based in Los Angeles, CA
        </p>
        <Link
          href="/work/showreel-2027"
          className="mt-10 inline-flex min-h-11 items-center gap-3 text-[0.75rem] uppercase tracking-[0.18em] text-text transition-opacity duration-300 hover:opacity-70 md:mt-12 md:text-[0.8125rem] md:tracking-[0.22em] lg:min-h-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-text/45">
            <Play
              aria-hidden
              className="ml-0.5"
              size={12}
              strokeWidth={1.25}
            />
          </span>
          Watch Showreel — 01:21
        </Link>
      </div>

      <div
        className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 md:bottom-8"
        aria-hidden
      >
        <ChevronDown
          className="scroll-hint text-text/50"
          size={22}
          strokeWidth={1.25}
        />
      </div>
    </section>
  );
}
