import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Only ever proxy public Instagram reel/post pages — never arbitrary URLs.
const IG_RE = /^https:\/\/(www\.)?instagram\.com\/(reel|p)\/[A-Za-z0-9_-]+\/?$/;
const IMG_HOST_RE = /(^|\.)(cdninstagram\.com|fbcdn\.net)$/;

const notFound = () =>
  new NextResponse(null, {
    status: 404,
    headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600" },
  });

function extractOgImage(html: string): string | null {
  const tags = html.match(/<meta[^>]+>/gi) ?? [];
  for (const tag of tags) {
    if (!/property=["']og:image["']/i.test(tag)) continue;
    const m = tag.match(/content=["']([^"']+)["']/i);
    if (m) return m[1].replace(/&amp;/g, "&");
  }
  return null;
}

/**
 * Instagram doesn't expose a public thumbnail URL, so we read the page's
 * Open Graph image and stream it back through our own origin with long cache
 * headers. Instagram may rate-limit or block server IPs — when it does, the
 * card simply keeps its gradient background.
 */
export async function GET(req: Request) {
  const target = new URL(req.url).searchParams.get("url") ?? "";
  if (!IG_RE.test(target)) return notFound();

  try {
    const page = await fetch(target, {
      headers: {
        "User-Agent": "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
        Accept: "text/html",
        "Accept-Language": "en",
      },
      redirect: "follow",
    });
    if (!page.ok) return notFound();

    const og = extractOgImage(await page.text());
    if (!og) return notFound();

    const imgUrl = new URL(og);
    if (imgUrl.protocol !== "https:" || !IMG_HOST_RE.test(imgUrl.hostname)) return notFound();

    const img = await fetch(imgUrl.toString());
    if (!img.ok) return notFound();

    const type = img.headers.get("content-type") ?? "image/jpeg";
    if (!type.startsWith("image/")) return notFound();

    return new NextResponse(await img.arrayBuffer(), {
      status: 200,
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
      },
    });
  } catch {
    return notFound();
  }
}
