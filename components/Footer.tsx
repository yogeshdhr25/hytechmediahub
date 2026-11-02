import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/assets";
import { CONTACT_LINK, NAV_LINKS, SERVICE_TITLES, SITE, WHATSAPP_URL } from "@/lib/site";

const colTitle = "text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500";
const colLink = "text-sm text-neutral-300 transition hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div aria-hidden="true" className="h-[3px] w-full bg-gradient-to-r from-brand to-brand-2" />
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Image
              src={asset("hy-logo-dark.webp")}
              alt="HY Tech Media Hub"
              width={64}
              height={64}
              className="h-14 w-14 object-contain"
            />
            <p className="mt-6 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {SITE.tagline}.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              {SITE.footerBlurb}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className={colTitle}>Quick Links</h3>
              <ul className="mt-5 space-y-3">
                {[...NAV_LINKS, CONTACT_LINK].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={colLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={colTitle}>Services</h3>
              <ul className="mt-5 space-y-3">
                {SERVICE_TITLES.map((t) => (
                  <li key={t}>
                    <Link href="/#services" className={colLink}>
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className={colTitle}>Contact</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a href={`mailto:${SITE.email}`} className={`${colLink} break-all`}>
                    {SITE.email}
                  </a>
                </li>
                {SITE.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className={colLink}>
                      {p.label}
                    </a>
                  </li>
                ))}
                <li className="text-neutral-400">{SITE.location}</li>
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center rounded-full bg-whatsapp px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:brightness-95"
              >
                WhatsApp us
              </a>
              <div className="mt-6 flex items-center gap-2">
                {SITE.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-neutral-700 text-xs font-semibold text-neutral-300 transition hover:border-white hover:bg-white hover:text-neutral-950"
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HY Tech Media Hub. All rights reserved.</p>
          <p>Made with care in Pune, India.</p>
        </div>
      </div>
    </footer>
  );
}
