import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry";

/**
 * Receives quote requests from the contact form.
 *
 * Delivery is pluggable: set ENQUIRY_WEBHOOK_URL to any endpoint that accepts JSON
 * (Zapier / Make / n8n / Google Apps Script / Slack workflow / your own CRM) and
 * each validated enquiry is forwarded there. Without it the route reports
 * `not_configured` honestly, and the form offers WhatsApp instead — nothing is
 * silently dropped. To store enquiries in PostgreSQL, replace `deliver()` with a
 * Prisma `enquiry.create()` call (see README).
 */
async function deliver(payload: Record<string, unknown>) {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return { delivered: false as const, reason: "not_configured" as const };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.ENQUIRY_WEBHOOK_SECRET
        ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  return { delivered: true as const };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  // Honeypot filled → pretend success to the bot, store nothing.
  if (parsed.data.company) return NextResponse.json({ ok: true });

  const { company: _company, ...enquiry } = parsed.data;
  void _company;

  try {
    const result = await deliver({
      ...enquiry,
      source: "florevia-website",
      receivedAt: new Date().toISOString(),
    });
    if (!result.delivered) {
      return NextResponse.json({ ok: false, error: result.reason }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
