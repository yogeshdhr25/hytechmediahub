import type { CSSProperties } from "react";
import Link from "next/link";
import { HERO, STATS } from "@/lib/site";
import CornerMarks from "./CornerMarks";
import { ArrowRight, ArrowUpRight } from "./Icons";

export default function Hero() {
  return (
    <div id="home">
      <section
        id="top"
        className="relative -mt-16 w-full overflow-hidden bg-cream lg:-mt-20"
      >
        {/* decorative background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0" />
          <div className="hy-float absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-indigo-300/30 blur-3xl sm:h-[36rem] sm:w-[36rem]" />
          <div className="hy-float absolute -bottom-32 left-1/4 h-[24rem] w-[24rem] rounded-full bg-orange-200/40 blur-3xl [animation-delay:-6s]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white/70" />
        </div>

        <CornerMarks />

        <div className="container-page relative flex min-h-[92svh] flex-col justify-center pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
          <p
            style={{ "--i": 0 } as CSSProperties}
            className="hero-fade mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-neutral-500 sm:text-[11px] lg:mb-10"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-3 py-1.5 tracking-[0.22em] text-neutral-700 backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="hy-ping absolute inset-0 rounded-full bg-emerald-500" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Available for New Projects
            </span>
            <span className="hidden h-3 w-px bg-neutral-300 sm:block" />
            <span className="flex items-center gap-2 text-neutral-900">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />
              HY Tech Media Hub
            </span>
            <span className="hidden h-3 w-px bg-neutral-300 sm:block" />
            <span className="text-neutral-800">{HERO.eyebrow}</span>
          </p>

          <h1
            className="hero-scroll font-display font-medium text-neutral-950"
            style={{
              fontSize: "clamp(2.75rem, 9.5vw, 8.25rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
            }}
          >
            {HERO.lines.map((line, i) => (
              <span key={line} className="hero-line block">
                <span className="hero-line-inner" style={{ "--i": i + 1 } as CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
            <span className="hero-line block">
              <span
                className="hero-line-inner"
                style={{ "--i": HERO.lines.length + 1 } as CSSProperties}
              >
                <span className="italic text-neutral-500">{HERO.accent}</span>
                <span className="text-neutral-950">.</span>
              </span>
            </span>
          </h1>

          <p
            style={{ "--i": HERO.lines.length + 2 } as CSSProperties}
            className="hero-fade mt-8 max-w-xl text-lg leading-relaxed text-neutral-600 sm:text-xl"
          >
            {HERO.intro}
          </p>

          <div
            style={{ "--i": HERO.lines.length + 3 } as CSSProperties}
            className="hero-fade mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/contact"
              className="inline-flex h-12 items-center gap-3 rounded-full bg-neutral-950 px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-[0_18px_35px_-15px_rgba(10,10,10,0.55)] sm:h-14"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="#work"
              className="inline-flex h-12 items-center gap-3 rounded-full border border-neutral-300 bg-white px-8 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-900 transition duration-300 hover:-translate-y-0.5 hover:border-neutral-900 hover:shadow-[0_18px_35px_-18px_rgba(10,10,10,0.35)] sm:h-14"
            >
              Explore our Work
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <ul
            style={{ "--i": HERO.lines.length + 4 } as CSSProperties}
            className="hero-fade mt-10 flex flex-wrap gap-x-10 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-neutral-500 sm:mt-12"
          >
            {HERO.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <div
            style={{ "--i": HERO.lines.length + 5 } as CSSProperties}
            className="hero-fade mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-neutral-200 pt-8 sm:mt-12 sm:grid-cols-4 sm:gap-8"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-semibold text-neutral-950 sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
