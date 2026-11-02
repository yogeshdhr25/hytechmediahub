import { Fragment, type CSSProperties } from "react";

const ROW_ONE = [
  "Digital Marketing",
  "Performance Marketing",
  "Video Production",
  "AI Content",
  "Graphic Design",
  "Website Development",
];

const ROW_TWO = ["Reels", "Ads", "Branding", "Video Editing", "Social Media", "Websites"];

function Row({
  items,
  reverse = false,
  outline = false,
  speed,
}: {
  items: string[];
  reverse?: boolean;
  outline?: boolean;
  speed: number;
}) {
  // Two identical halves so translating by -50% loops seamlessly.
  const half = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <Fragment key={t}>
          <span
            className={`whitespace-nowrap px-6 font-display font-semibold uppercase tracking-tight sm:px-10 ${
              outline ? "marquee-outline" : "text-white"
            }`}
          >
            {t}
          </span>
          <span className="h-2 w-2 shrink-0 rounded-full bg-brand sm:h-2.5 sm:w-2.5" />
        </Fragment>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee-track ${reverse ? "is-reverse" : ""}`}
      style={
        {
          "--marquee-speed": `${speed}s`,
          fontSize: "clamp(1.75rem, 5.5vw, 4.25rem)",
          lineHeight: 1.15,
        } as CSSProperties
      }
    >
      {half(false)}
      {half(true)}
    </div>
  );
}

/** Endless scrolling ticker between the hero and the client logos. */
export default function Marquee() {
  return (
    <section
      aria-label="What we do"
      className="marquee overflow-hidden bg-ink py-5 sm:py-7"
    >
      <Row items={ROW_ONE} speed={45} />
      <div className="mt-1 sm:mt-2">
        <Row items={ROW_TWO} speed={55} reverse outline />
      </div>
    </section>
  );
}
