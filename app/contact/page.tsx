import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone } from "@/components/Icons";
import SectionEyebrow from "@/components/SectionEyebrow";
import { CONTACT, SITE, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Pitch HY Tech Media Hub your idea, brand or growth goal — we reply within one working day.",
  alternates: { canonical: "/contact" },
};

const row = "flex items-start gap-3 text-neutral-800 transition hover:text-neutral-950";
const iconWrap =
  "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700";

export default function ContactPage() {
  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionEyebrow>{CONTACT.eyebrow}</SectionEyebrow>
          <h1
            className="font-display font-semibold tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", lineHeight: 0.98 }}
          >
            {CONTACT.heading}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg">
            {CONTACT.text}
          </p>

          <ul className="mt-10 space-y-5 text-[15px]">
            <li>
              <a href={`mailto:${SITE.email}`} className={row}>
                <span className={iconWrap}>
                  <Mail className="h-4 w-4" />
                </span>
                <span className="pt-1.5 break-all">{SITE.email}</span>
              </a>
            </li>
            {SITE.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className={row}>
                  <span className={iconWrap}>
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="pt-1.5">{p.label}</span>
                </a>
              </li>
            ))}
            <li className={row}>
              <span className={iconWrap}>
                <MapPin className="h-4 w-4" />
              </span>
              <span className="pt-1.5">{SITE.location}</span>
            </li>
          </ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-whatsapp px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp · {SITE.whatsappLabel}
          </a>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600 transition hover:text-neutral-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to home
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
