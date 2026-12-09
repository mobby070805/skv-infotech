import { NextResponse } from "next/server";
import { enquiryOptions } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Receives the website enquiry form and forwards it to the Google Apps Script
   that adds it to the leads sheet and emails the team (see google-apps-script/). */

const WEBHOOK_URL = process.env.LEADS_WEBHOOK_URL;
const WEBHOOK_SECRET = process.env.LEADS_WEBHOOK_SECRET;

// Simple per-IP limit: 5 enquiries per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (str(body.company, 200)) return NextResponse.json({ ok: true });

  const lead = {
    name: str(body.name, 100),
    phone: str(body.phone, 20),
    email: str(body.email, 150),
    category: str(body.category, 60),
    brand: str(body.brand, 40),
    details: str(body.details, 2000),
    page: str(body.page, 300),
  };

  const option = enquiryOptions.find((o) => o.label === lead.category);
  const errors: string[] = [];
  if (!lead.name) errors.push("name");
  if (!/^[+0-9 ()-]{8,20}$/.test(lead.phone) || lead.phone.replace(/\D/g, "").length < 8) errors.push("mobile");
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push("email");
  if (!option) errors.push("category");
  if (lead.brand && !option?.brands.includes(lead.brand)) lead.brand = "";
  if (errors.length) {
    return NextResponse.json({ ok: false, error: `Please check: ${errors.join(", ")}.` }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many enquiries. Please call or WhatsApp us instead." }, { status: 429 });
  }

  if (!WEBHOOK_URL || !WEBHOOK_SECRET) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[enquiry] LEADS_WEBHOOK_URL / LEADS_WEBHOOK_SECRET not set. Lead NOT saved (dev only):", lead);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[enquiry] LEADS_WEBHOOK_URL / LEADS_WEBHOOK_SECRET are not configured.");
    return NextResponse.json({ ok: false, error: "We couldn't send your enquiry. Please call or WhatsApp us." }, { status: 503 });
  }

  try {
    // Apps Script answers a POST with a redirect to the result; fetch follows it.
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, secret: WEBHOOK_SECRET }),
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      cache: "no-store",
    });
    const text = await res.text();
    let result: { ok?: boolean; error?: string } = {};
    try {
      result = JSON.parse(text);
    } catch {
      /* Not JSON: usually a Google sign-in or error page, meaning the deployment access is wrong. */
    }
    if (!res.ok || !result.ok) {
      console.error("[enquiry] Leads webhook failed:", res.status, result.error ?? text.slice(0, 200));
      return NextResponse.json({ ok: false, error: "We couldn't send your enquiry. Please call or WhatsApp us." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] Leads webhook error:", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your enquiry. Please call or WhatsApp us." }, { status: 502 });
  }
}
