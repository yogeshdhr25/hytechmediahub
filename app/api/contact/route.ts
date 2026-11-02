import { NextResponse } from "next/server";
import { SERVICE_TITLES } from "@/lib/site";

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  details?: unknown;
  website?: unknown; // honeypot
};

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort, per-instance throttle (serverless instances are ephemeral,
// so this only blunts bursts — the honeypot + validation do the rest).
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) hits.clear();
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (throttled(ip)) {
    return NextResponse.json(
      { error: "Too many enquiries from this connection. Please try again later." },
      { status: 429 },
    );
  }

  const name = str(body.name, 120);
  const company = str(body.company, 160);
  const email = str(body.email, 200);
  const phone = str(body.phone, 40);
  const serviceRaw = str(body.service, 80);
  const details = str(body.details, 4000);
  const service = (SERVICE_TITLES as readonly string[]).includes(serviceRaw) ? serviceRaw : "";

  if (!name || !EMAIL_RE.test(email) || !details) {
    return NextResponse.json(
      { error: "Please fill in your name, a valid email and your project details." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "info@hytechmediahub.com";
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY / CONTACT_FROM_EMAIL not configured");
    return NextResponse.json(
      { error: "Our enquiry form is temporarily unavailable." },
      { status: 503 },
    );
  }

  const lines = [
    ["Name", name],
    ["Company", company || "—"],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Service", service || "—"],
  ] as const;

  const text = `${lines.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${details}`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0a0a0a">
<h2 style="margin:0 0 16px">New website enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">
${lines
  .map(
    ([k, v]) =>
      `<tr><td style="color:#666;padding-right:16px">${k}</td><td><strong>${esc(v)}</strong></td></tr>`,
  )
  .join("")}
</table>
<h3 style="margin:24px 0 8px">Project details</h3>
<p style="white-space:pre-wrap;margin:0">${esc(details)}</p>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry — ${name}${company ? ` (${company})` : ""}${service ? ` · ${service}` : ""}`,
        text,
        html,
      }),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      return NextResponse.json(
        { error: "We couldn’t send your enquiry right now." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json({ error: "We couldn’t send your enquiry right now." }, { status: 502 });
  }
}
