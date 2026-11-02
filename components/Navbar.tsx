"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/assets";
import { CONTACT_LINK, NAV_LINKS } from "@/lib/site";
import { ArrowUpRight, Close, Menu } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="container-page pt-2.5 sm:pt-3 lg:pt-3">
        <nav
          aria-label="Primary"
          className={`nav-in pointer-events-auto flex h-14 items-center justify-between gap-3 rounded-full border pl-3 pr-3 backdrop-blur-xl transition-all duration-300 sm:h-16 sm:pl-4 sm:pr-2 lg:h-[68px] lg:pl-5 ${
            scrolled
              ? "border-neutral-200 bg-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
              : "border-neutral-200/60 bg-white/70 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
          }`}
        >
          <Link href="/" onClick={close} aria-label="HY Tech Media Hub — home" className="shrink-0">
            <Image
              src={asset("hy-logo.png")}
              alt="HY Tech Media Hub"
              width={44}
              height={44}
              priority
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-4 py-2 text-[13px] font-medium text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={CONTACT_LINK.href}
              className="hidden h-11 items-center gap-2 rounded-full bg-neutral-950 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800 sm:inline-flex lg:h-12"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-neutral-300 text-neutral-900 transition hover:bg-neutral-100 lg:hidden"
            >
              {open ? <Close className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {open ? (
          <div
            id="mobile-menu"
            className="pointer-events-auto mt-2 overflow-hidden rounded-3xl border border-neutral-200 bg-white/95 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.12)] backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {[...NAV_LINKS, CONTACT_LINK].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-neutral-800 transition hover:bg-neutral-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={CONTACT_LINK.href}
              onClick={close}
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-950 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
