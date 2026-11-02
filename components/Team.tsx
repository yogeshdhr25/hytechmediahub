import Image from "next/image";
import { asset } from "@/lib/assets";
import { TEAM } from "@/lib/site";
import Reveal from "./Reveal";
import SectionEyebrow from "./SectionEyebrow";

export default function Team() {
  return (
    <section
      id="team"
      className="scroll-mt-24 border-t border-neutral-100 bg-neutral-50 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <Reveal className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionEyebrow>{TEAM.eyebrow}</SectionEyebrow>
            <h2
              className="font-display font-semibold tracking-tight text-neutral-950"
              style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", lineHeight: 1 }}
            >
              {TEAM.heading[0]}
              <br />
              {TEAM.heading[1]}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-base leading-relaxed text-neutral-600">{TEAM.blurb}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TEAM.members.map((m, i) => (
            <Reveal
              key={m.name}
              delay={(i % 4) * 70}
              className="group overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200 transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)] hover:ring-neutral-900"
            >
              <div className="aspect-[4/5] overflow-hidden bg-neutral-200">
                <Image
                  src={asset(m.image)}
                  alt={m.name}
                  width={400}
                  height={500}
                  sizes="(min-width:1024px) 22vw, 46vw"
                  style={{ objectPosition: "pos" in m ? m.pos : undefined }}
                  className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <div className="p-4 lg:p-5">
                <div className="font-display text-base font-semibold leading-tight sm:text-lg">
                  {m.name}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  {m.role}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
