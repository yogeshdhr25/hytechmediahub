/**
 * Small "+" registration marks at the corners of a section — a quiet
 * editorial-studio detail. Place inside a `relative` (or `absolute`-parent)
 * container; purely decorative.
 */
export default function CornerMarks({ dark = false }: { dark?: boolean }) {
  const cls = `pointer-events-none absolute font-mono text-base leading-none select-none ${
    dark ? "text-white/20" : "text-neutral-300"
  }`;
  return (
    <>
      <span aria-hidden="true" className={`${cls} left-4 top-4 sm:left-6 sm:top-6`}>
        +
      </span>
      <span aria-hidden="true" className={`${cls} right-4 top-4 sm:right-6 sm:top-6`}>
        +
      </span>
      <span aria-hidden="true" className={`${cls} bottom-4 left-4 sm:bottom-6 sm:left-6`}>
        +
      </span>
      <span aria-hidden="true" className={`${cls} bottom-4 right-4 sm:bottom-6 sm:right-6`}>
        +
      </span>
    </>
  );
}
