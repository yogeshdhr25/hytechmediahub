import type { ReactNode } from "react";

export default function SectionEyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] ${
        light ? "text-neutral-400" : "text-neutral-500"
      }`}
    >
      <span className={`h-px w-6 ${light ? "bg-neutral-600" : "bg-neutral-400"}`} />
      {children}
    </p>
  );
}
