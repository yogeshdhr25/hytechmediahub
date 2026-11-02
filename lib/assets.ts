/**
 * Resolves an image inside /public/assets.
 *
 * By default images are served from this project (`/assets/<file>`).
 * While migrating you can set NEXT_PUBLIC_ASSET_BASE=https://hytechmediahub.com
 * to load them from the currently-live site instead.
 */
const BASE = (process.env.NEXT_PUBLIC_ASSET_BASE ?? "").replace(/\/$/, "");

export function asset(file: string): string {
  return `${BASE}/assets/${file}`;
}
