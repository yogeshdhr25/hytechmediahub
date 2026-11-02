#!/usr/bin/env node
/**
 * Downloads every image the site uses from the live site into /public/assets.
 *
 *   npm run assets                      # from https://hytechmediahub.com
 *   ASSET_SOURCE=https://example.com npm run assets
 *
 * Run this once on your own machine (or wherever the source site is reachable),
 * then commit public/assets. Existing files are skipped unless you pass --force.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = (process.env.ASSET_SOURCE ?? "https://hytechmediahub.com").replace(/\/$/, "");
const FORCE = process.argv.includes("--force");
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "assets");

const FILES = [
  "hy-logo.png",
  "hy-logo-dark.webp",
  "service-digital-marketing.jpg",
  "service-performance.jpg",
  "service-video-production.jpg",
  "service-editing-ai.jpg",
  "service-graphic-design.jpg",
  "service-website.jpg",
  "team-yogiraj.jpg",
  "team-harshada.webp",
  "team-yogita.png",
  "team-sandeep.png",
  "team-shubhangi.png",
  "team-abhijit.jpg",
  "team-aniket.png",
  "team-akash.jpeg",
  "client-sunedge.png",
  "client-sunedge-ayurvedic.png",
  "path-to-value.png",
  "client-svm.png",
  "client-ie-centre.png",
  "client-photopixel.png",
  "client-class-holidays.png",
  "client-planned.webp",
  "client-defiant.png",
  "client-mysoil.png",
];

const exists = (p) => access(p).then(() => true, () => false);

await mkdir(OUT, { recursive: true });

let ok = 0;
let skipped = 0;
const failed = [];

for (const file of FILES) {
  const dest = path.join(OUT, file);
  if (!FORCE && (await exists(dest))) {
    skipped++;
    continue;
  }
  try {
    const res = await fetch(`${SOURCE}/assets/${file}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log(`  ✓ ${file}`);
  } catch (err) {
    failed.push(file);
    console.log(`  ✗ ${file} — ${err.message}`);
  }
}

console.log(`\nDownloaded ${ok}, skipped ${skipped}, failed ${failed.length}.`);
if (failed.length) process.exitCode = 1;
