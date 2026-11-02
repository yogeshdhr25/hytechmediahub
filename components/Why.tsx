import { WHY } from "@/lib/site";
import Reveal from "./Reveal";
import SectionEyebrow from "./SectionEyebrow";

export default function Why() {
  return (
    <div id="about" className="scroll-mt-24">
      <section id="why" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
        <div className="container-page">
          <Reveal className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SectionEyebrow>{WHY.eyebrow}</SectionEyebrow>
              <h2
                className="font-display font-semibold tracking-tight text-neutral-950"
                style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.5rem)", lineHeight: 1.02 }}
              >
                {WHY.heading[0]}
                <br />
                {WHY.heading[1]}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">{WHY.blurb}</p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.points.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 3) * 80}
                className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)] lg:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-3 select-none font-display text-7xl font-medium text-neutral-100 transition-colors duration-300 group-hover:text-neutral-200 sm:text-8xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-3 font-display text-xl font-medium sm:text-2xl">{p.title}</div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
