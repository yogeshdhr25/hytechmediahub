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
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-neutral-950 px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-[0_18px_35px_-15px_rgba(10,10,10,0.55)]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full bg-whatsapp px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-95 hover:shadow-[0_18px_35px_-18px_rgba(37,211,102,0.55)]"
            >
              Message us on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
