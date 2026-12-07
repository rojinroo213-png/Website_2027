import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";


// Escape HTML special chars to prevent XSS in the email body
function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

// ── Rate limiting ────────────────────────────────────────────────────────────
const rateLimitStore = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX       = 3;              // max 3 submissions per window per IP

function isRateLimited(ip: string, now: number): boolean {
  const hits = (rateLimitStore.get(ip) ?? []).filter(t => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) return true;
  rateLimitStore.set(ip, [...hits, now]);
  return false;
}

// ── Route ────────────────────────────────────────────────────────────────────
const MIN_ELAPSED_MS = 3_000; // reject if form submitted in under 3 seconds

export async function POST(req: NextRequest) {
  const now = Date.now();

  // 1. Rate limiting by IP
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email, company, projectType, budget, message, _hp, _t } = body;

  // 2. Honeypot — bots fill this, humans never see it
  if (_hp) {
    // Silently accept so bots don't know they were rejected
    return NextResponse.json({ ok: true });
  }

  // 3. Time-based detection — reject if submitted suspiciously fast
  const formLoadedAt = parseInt(_t ?? "0", 10);
  if (!formLoadedAt || now - formLoadedAt < MIN_ELAPSED_MS) {
    return NextResponse.json(
      { error: "Submission rejected. Please try again." },
      { status: 400 }
    );
  }

  // 4. Required field validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const sName = esc(name.trim());
  const sEmail = esc(email.trim());
  const sCompany = company ? esc(company.trim()) : "";
  const sProjectType = projectType ? esc(projectType.trim()) : "";
  const sBudget = budget ? esc(budget.trim()) : "";
  const sMessage = esc(message.trim());

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(key);
    await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: "rojinrookhosh@gmail.com",
      replyTo: email.trim(),
      subject: `New message from ${sName}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#1b1a1a;">New Contact Form Submission</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;font-weight:600;color:#555;">Name</td><td style="padding:8px 0;">${sName}</td></tr>
            <tr><td style="padding:8px 0;font-weight:600;color:#555;">Email</td><td style="padding:8px 0;"><a href="mailto:${sEmail}">${sEmail}</a></td></tr>
            ${sCompany     ? `<tr><td style="padding:8px 0;font-weight:600;color:#555;">Company</td><td style="padding:8px 0;">${sCompany}</td></tr>` : ""}
            ${sProjectType ? `<tr><td style="padding:8px 0;font-weight:600;color:#555;">Project Type</td><td style="padding:8px 0;">${sProjectType}</td></tr>` : ""}
            ${sBudget      ? `<tr><td style="padding:8px 0;font-weight:600;color:#555;">Budget / Timeline</td><td style="padding:8px 0;">${sBudget}</td></tr>` : ""}
          </table>
          <hr style="margin:16px 0;border:none;border-top:1px solid #eee;"/>
          <h3 style="color:#1b1a1a;">Message</h3>
          <p style="white-space:pre-wrap;color:#333;">${sMessage}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
