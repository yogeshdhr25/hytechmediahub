"use client";

import Image from "next/image";
import { useState } from "react";
import { asset } from "@/lib/assets";
import { SERVICES } from "@/lib/site";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * Numbered services list with a sticky preview panel: hovering (or
 * keyboard-focusing) a row crossfades the panel to that service's image.
 * Works without JS too — the list is just anchor links, and the first
 * service's image renders server-side.
 */
export default function ServicesIndex() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <ol className="divide-y divide-neutral-200 border-y border-neutral-200 lg:col-span-7">
        {SERVICES.map((s, i) => (
          <li key={s.title}>
            <a
              href={`#service-${slug(s.title)}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 py-5 transition-colors sm:grid-cols-[4rem_1fr_auto] sm:px-2 lg:py-6 ${
                active === i ? "bg-neutral-50" : "hover:bg-neutral-50"
              }`}
            >
              <span
                className={`font-mono text-xs font-semibold transition-colors ${
                  active === i ? "text-brand" : "text-neutral-400"
                }`}
              >
                {pad(i)}
              </span>
              <span
                className={`font-display text-xl font-medium tracking-tight transition-colors sm:text-2xl lg:text-3xl ${
                  active === i ? "text-neutral-950" : "text-neutral-600"
                }`}
              >
                {s.title}
              </span>
              <span className="col-start-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500 sm:col-start-3">
                {s.tags.slice(0, 2).join(" · ")}
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className="lg:col-span-5">
        <div className="sticky top-24 overflow-hidden rounded-2xl bg-neutral-950 lg:top-28">
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[4/5]">
            {SERVICES.map((s, i) => (
              <Image
                key={s.image}
                src={asset(s.image)}
                alt={s.title}
                fill
                sizes="(min-width:1024px) 38vw, 100vw"
                priority={i === 0}
                className={`object-cover transition-opacity duration-700 ease-out ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60">
                {pad(active)} / {pad(SERVICES.length - 1)}
              </div>
              <div className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
                {SERVICES[active].title}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
