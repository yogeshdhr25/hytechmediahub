import Link from "next/link";
import { CTA, SITE, WHATSAPP_URL } from "@/lib/site";
import CornerMarks from "./CornerMarks";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import SectionEyebrow from "./SectionEyebrow";

export default function CtaSection() {
  return (
    <section className="relative scroll-mt-24 overflow-hidden py-20 lg:py-32">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <CornerMarks />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <SectionEyebrow>{CTA.eyebrow}</SectionEyebrow>
          </div>
          <h2
            className="font-medium tracking-tight text-neutral-950"
            style={{
              fontSize: "clamp(2.25rem, 6.5vw, 5rem)",
              lineHeight: 1.02,
              fontFamily: "'Times New Roman', Times, serif",
              fontWeight: 700
            }}
          >
            {CTA.heading[0]}
            <br />
            <span className="italic text-neutral-500">{CTA.heading[1]}</span>
          </h2>
          <p
            className="mx-auto mt-6 max-w-lg text-base text-neutral-600 sm:text-lg"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            {CTA.text}
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-neutral-950 px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300
cat > ~/Documents/hytechmediahub/components/Navbar.tsx << 'EOF'
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/assets";
import { CONTACT_LINK, NAV_LINKS } from "@/lib/site";
import { ArrowUpRight } from "./Icons";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mobileMenuItems = NAV_LINKS.map((link) => ({
    label: link.label,
    href: link.href,
  }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 flex h-16 items-center transition-all duration-200 lg:h-20 ${
        scrolled
          ? "border-b border-neutral-200 bg-white/80 backdrop-blur-md"
          : "bg-white/0"
      }`}
    >
      <nav className="container-page flex w-full items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={asset("hy-logo.png")}
            alt="HY Tech Media Hub"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
          <span className="hidden text-sm font-semibold text-neutral-950 sm:inline">
            HY Tech
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href={CONTACT_LINK}
          className="hidden items-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all hover:bg-neutral-800 lg:inline-flex"
        >
          Start a Project
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <MobileMenu
            items={mobileMenuItems}
            activeItem={NAV_LINKS[0]?.label}
          />
        </div>
      </nav>
    </header>
  );
}
