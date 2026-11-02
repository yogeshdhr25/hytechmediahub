"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  WEB_CATEGORY,
  WORK_CATEGORIES,
  WORK_INTRO,
  type WorkCategory,
  type WorkItem,
} from "@/lib/site";
import { ArrowLeft, ChevronRight, ExternalLink, Play } from "./Icons";
import Reveal from "./Reveal";
import SectionEyebrow from "./SectionEyebrow";

type View = "home" | "all" | string;

const pad = (n: number) => String(n).padStart(2, "0");
const TOTAL = WORK_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);

function projectsLabel(n: number) {
  return `${pad(n)} ${n === 1 ? "project" : "projects"}`;
}

/** Image that quietly disappears if it fails to load (tile keeps its gradient). */
function Thumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover opacity-100 transition duration-700 group-hover:scale-[1.04]"
    />
  );
}

function WorkCard({ item, cat, index }: { item: WorkItem; cat: WorkCategory; index: number }) {
  const isVideo = item.platform === "YouTube" || item.href.includes("/reel/");
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title} — opens on ${item.platform}`}
      className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl p-6 text-white transition hover:-translate-y-1 hover:shadow-xl"
      style={{ background: `linear-gradient(135deg, ${cat.color}, #0a0a0a)` }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Thumb src={item.thumb} alt={item.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
      </div>

      <div className="relative flex items-start justify-between">
        <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur">
          {cat.tag}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] opacity-70">
          {pad(index + 1)}
        </span>
      </div>

      {isVideo ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 opacity-70 transition group-hover:opacity-100">
          <div className="grid h-16 w-16 place-items-center rounded-full border-2 border-white/90 bg-black/25 backdrop-blur">
            <Play className="h-6 w-6 fill-white text-white" />
          </div>
        </div>
      ) : null}

      <div className="relative">
        <div className="font-display text-xl font-semibold leading-tight sm:text-2xl">
          {item.title}
        </div>
        {item.note ? (
          <p className="mt-2 text-[11px] leading-snug text-amber-200">{item.note}</p>
        ) : null}
        <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] opacity-80">
          {item.platform}
          <ExternalLink className="h-3 w-3" />
        </div>
      </div>
    </a>
  );
}

function CaseStudy() {
  const cs = WEB_CATEGORY.caseStudy;
  const [failed, setFailed] = useState(false);
  return (
    <div className="grid overflow-hidden rounded-3xl border border-neutral-200 bg-white lg:grid-cols-12">
      <div className="relative bg-neutral-100 lg:col-span-7">
        <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-white px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="ml-3 truncate rounded-full bg-neutral-100 px-3 py-1 text-[11px] text-neutral-500">
            photopixel.co.in
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full">
          {failed ? (
            <div className="grid h-full w-full place-items-center text-sm text-neutral-400">
              Preview unavailable
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cs.screenshot}
              alt={`${cs.name} website preview`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <span
          className="inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white"
          style={{ background: WEB_CATEGORY.color }}
        >
          {cs.tag}
        </span>
        <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
          {cs.name}
        </h3>
        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          {cs.role}
        </p>
        <p className="mt-5 text-base leading-relaxed text-neutral-600">{cs.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={cs.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-neutral-950 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800"
          >
            View live website
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={cs.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-neutral-300 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-900 transition hover:border-neutral-900"
          >
            Instagram
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [view, setView] = useState<View>("home");
  const sectionRef = useRef<HTMLElement | null>(null);
  const first = useRef(true);

  // Bring the section into view whenever the visitor drills in or out.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [view]);

  const back = useCallback(() => setView("home"), []);

  const active = WORK_CATEGORIES.find((c) => c.id === view);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="mt-20 scroll-mt-24 border-t border-neutral-100 bg-neutral-50 py-16 sm:py-20 lg:mt-28 lg:py-28"
    >
      <div className="container-page">
        <Reveal className="mb-8 lg:mb-12">
          <SectionEyebrow>{WORK_INTRO.eyebrow}</SectionEyebrow>
          <h2
            className="font-display font-semibold tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", lineHeight: 1 }}
          >
            {WORK_INTRO.heading[0]}
            <br />
            {WORK_INTRO.heading[1]}
          </h2>
          <p className="mt-3 max-w-xl text-sm text-neutral-600 sm:text-base">{WORK_INTRO.blurb}</p>
        </Reveal>

        {view === "home" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <button
              type="button"
              onClick={() => setView("all")}
              className="group flex items-center justify-between rounded-2xl bg-neutral-900 p-6 text-left text-white transition hover:-translate-y-1 hover:shadow-xl lg:p-8"
            >
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] opacity-70">
                  Everything
                </div>
                <div className="mt-2 font-display text-2xl font-semibold sm:text-3xl">All Work</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] opacity-70">
                  {TOTAL} projects
                </div>
              </div>
              <ChevronRight className="h-6 w-6 shrink-0 transition group-hover:translate-x-1" />
            </button>

            {[...WORK_CATEGORIES, null].map((c) => {
              const id = c ? c.id : WEB_CATEGORY.id;
              const color = c ? c.color : WEB_CATEGORY.color;
              const kicker = c ? c.kicker : WEB_CATEGORY.kicker;
              const label = c ? c.label : WEB_CATEGORY.label;
              const count = c ? c.items.length : 1;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-neutral-900 hover:shadow-lg lg:p-8"
                >
                  <div
                    className="absolute right-0 top-0 h-16 w-16 rounded-bl-full opacity-90"
                    style={{ background: color }}
                  />
                  <div className="relative">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
                      {kicker}
                    </div>
                    <div className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{label}</div>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                      {projectsLabel(count)}
                    </div>
                  </div>
                  <ChevronRight className="relative h-6 w-6 shrink-0 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-neutral-900" />
                </button>
              );
            })}
          </div>
        ) : (
          <div>
            <button
              type="button"
              onClick={back}
              className="mb-8 inline-flex h-10 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-900 transition hover:border-neutral-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to categories
            </button>

            {view === "all" ? (
              <div className="space-y-14">
                {WORK_CATEGORIES.map((c) => (
                  <div key={c.id}>
                    <CategoryHeading color={c.color} label={c.label} count={c.items.length} />
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {c.items.map((item, i) => (
                        <WorkCard key={item.href} item={item} cat={c} index={i} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : active ? (
              <div>
                <CategoryHeading color={active.color} label={active.label} count={active.items.length} />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {active.items.map((item, i) => (
                    <WorkCard key={item.href} item={item} cat={active} index={i} />
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <CategoryHeading color={WEB_CATEGORY.color} label={WEB_CATEGORY.label} count={1} />
                <CaseStudy />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function CategoryHeading({ color, label, count }: { color: string; label: string; count: number }) {
  return (
    <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      <span className="text-neutral-900">{label}</span>
      <span className="text-neutral-400">— {count} {count === 1 ? "project" : "projects"}</span>
    </div>
  );
}
