import Image from "next/image";
import { asset } from "@/lib/assets";
import { SERVICES, SERVICES_INTRO } from "@/lib/site";
import { ArrowRight } from "./Icons";
import Reveal from "./Reveal";
import SectionEyebrow from "./SectionEyebrow";
import ServicesIndex from "./ServicesIndex";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Services() {
  return (
    <>
      {/* Intro + index */}
      <section id="services" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
        <div className="container-page">
          <Reveal className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>{SERVICES_INTRO.eyebrow}</SectionEyebrow>
              <h2
                className="font-display font-medium tracking-tight text-neutral-950"
                style={{ fontSize: "clamp(2rem, 5.5vw, 4.25rem)", lineHeight: 1.05 }}
              >
                {SERVICES_INTRO.heading[0]}
                <br />
                <span className="italic text-neutral-500">{SERVICES_INTRO.heading[1]}</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
                {SERVICES_INTRO.blurb}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <ServicesIndex />
          </Reveal>
        </div>
      </section>

      {/* Detail cards */}
      <section className="scroll-mt-24 py-4 lg:py-8">
        <div className="container-page">
          <div className="space-y-20 sm:space-y-24 lg:space-y-32">
            {SERVICES.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <Reveal
                  key={s.title}
                  className="grid scroll-mt-28 gap-6 lg:grid-cols-12 lg:gap-10"
                >
                  <div
                    id={`service-${slug(s.title)}`}
                    className={`relative overflow-hidden rounded-2xl bg-neutral-950 lg:col-span-7 ${
                      flip ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full sm:aspect-[3/2]">
                      <Image
                        src={asset(s.image)}
                        alt={s.title}
                        fill
                        sizes="(min-width:1024px) 58vw, 100vw"
                        className="object-cover transition duration-700 hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-1.5 sm:inset-x-8 sm:bottom-6">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-5 lg:self-center ${flip ? "lg:order-1" : ""}`}>
                    <div className="font-mono text-xs font-semibold text-neutral-400">
                      {pad(i)} — Service
                    </div>
                    <h3
                      className="mt-3 font-display font-semibold tracking-[-0.01em] text-neutral-950"
                      style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", lineHeight: 1.05 }}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
                      {s.text}
                    </p>
                    <a
                      href="#work"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-900 underline decoration-neutral-300 underline-offset-8 transition hover:decoration-neutral-900"
                    >
                      View related work
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
