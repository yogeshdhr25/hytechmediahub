import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[70svh] place-items-center py-24 text-center">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-neutral-500">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-neutral-950 sm:text-7xl">
          Page not found.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-neutral-600">
          The page you’re looking for has moved or doesn’t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-neutral-950 px-8 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
