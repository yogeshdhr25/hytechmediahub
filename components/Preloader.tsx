"use client";

import { useEffect, useState } from "react";
import HYLoaderIcon from "./HYLoaderIcon";

const SHOW_MS = 1100;

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("hy-pre") === "1";
      sessionStorage.setItem("hy-pre", "1");
    } catch {
      /* storage unavailable — just play the intro */
    }

    if (seen) {
      setGone(true);
      return;
    }

    const t1 = window.setTimeout(() => setHidden(true), SHOW_MS);
    const t2 = window.setTimeout(() => setGone(true), SHOW_MS + 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      id="preloader"
      data-hidden={hidden}
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center bg-white"
    >
      <HYLoaderIcon size="large" />
      <p className="absolute inset-x-0 bottom-10 text-center text-[10px] font-semibold uppercase tracking-[0.5em] text-neutral-400">
        HY Tech Media Hub
      </p>
    </div>
  );
}
