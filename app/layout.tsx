import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { SITE } from "@/lib/site";
import { asset } from "@/lib/assets";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Premium editorial display face, used only for headlines (see globals.css
// --font-display). Body copy and UI labels stay on Inter for legibility.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s | HY Tech Media Hub",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "digital marketing agency Pune",
    "creative agency Pune",
    "performance marketing",
    "video production",
    "AI video",
    "graphic design",
    "website development",
    "HY Tech Media Hub",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/assets/hy-logo.png", apple: "/assets/hy-logo.png" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    locale: "en_IN",
    images: [{ url: "/assets/hy-logo.png", alt: SITE.name }],
  },
  twitter: {
    card: "summary",
    title: SITE.title,
    description: SITE.description,
    images: ["/assets/hy-logo.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint: enables the scroll-reveal styles and skips the
// preloader on repeat visits within the same browser session.
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('hy-pre')==='1'){d.classList.add('no-pre');}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/assets/hy-logo.png`,
  image: `${SITE.url}/assets/hy-logo.png`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: SITE.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
        {/* Warm up the asset origin when images are served from another host */}
        {asset("x").startsWith("http") ? (
          <link rel="preconnect" href={new URL(asset("x")).origin} />
        ) : null}
      </head>
      <body className="min-h-screen bg-white font-sans text-neutral-900 antialiased">
        <Preloader />
        <ScrollProgress />
        <Navbar />
        <main className="pt-16 lg:pt-20">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
