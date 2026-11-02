import Image from "next/image";
import { asset } from "@/lib/assets";
import { CLIENTS } from "@/lib/site";
import Reveal from "./Reveal";
import SectionEyebrow from "./SectionEyebrow";

export default function Clients() {
  return (
    <section
      id="clients"
      className="scroll-mt-24 border-y border-neutral-100 bg-neutral-50 py-14 lg:py-20"
    >
      <div className="container-page">
        <Reveal className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow>{CLIENTS.eyebrow}</SectionEyebrow>
            <h2 className="max-w-xl font-display text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
              {CLIENTS.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-500">{CLIENTS.blurb}</p>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {CLIENTS.logos.map((c) => (
            <div
              key={c.name}
              className="group flex aspect-[3/2] items-center justify-center rounded-xl border border-transparent bg-white p-4 transition duration-300 hover:border-neutral-200 hover:shadow-[0_16px_40px_-28px_rgba(0,0,0,0.4)] sm:p-6"
            >
              <Image
                src={asset(c.file)}
                alt={c.name}
                width={180}
                height={90}
                sizes="(min-width:1024px) 180px, 40vw"
                className="max-h-full max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
