"use client";

import { useEffect, useState } from "react";
import { OFFICE_HOURS, WHATSAPP_URL } from "@/lib/site";
import { MessageCircle } from "./Icons";

/** Is the team in office right now (India time)? */
function isOpenNow(): boolean {
  const ist = new Date(Date.now() + OFFICE_HOURS.tzOffsetMin * 60_000);
  const day = ist.getUTCDay();
  const hour = ist.getUTCHours();
  return (
    (OFFICE_HOURS.days as readonly number[]).includes(day) &&
    hour >= OFFICE_HOURS.openHour &&
    hour < OFFICE_HOURS.closeHour
  );
}

export default function WhatsAppFab() {
  // null until mounted, so server and browser render the same markup
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const tick = () => setOpen(isOpenNow());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const status = open === null ? "" : open ? "Online now" : "We reply next working day";

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={status ? `Chat on WhatsApp — ${status}` : "Chat on WhatsApp"}
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-3 rounded-full bg-whatsapp px-3 py-3 text-white shadow-xl shadow-[#25D366]/30 transition hover:scale-105 lg:bottom-6 lg:right-6 lg:px-5"
    >
      <span className="relative">
        <MessageCircle className="h-6 w-6" />
        {open !== null ? (
          <span
            aria-hidden="true"
            className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-whatsapp ${
              open ? "bg-white" : "bg-amber-300"
            }`}
          >
            {open ? (
              <span className="hy-ping absolute inset-0 rounded-full bg-white" />
            ) : null}
          </span>
        ) : null}
      </span>
      <span className="hidden leading-tight lg:block">
        <span className="block text-sm font-semibold">Chat with us</span>
        {status ? <span className="block text-[11px] font-medium text-white/85">{status}</span> : null}
      </span>
    </a>
  );
}
