import { NextRequest, NextResponse } from "next/server";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const SPAM_PATTERNS = [
  /\b(viagra|cialis|casino|crypto|bitcoin|nft|forex|loan|debt|seo\s+service|buy\s+followers|cheap\s+traffic)\b/i,
  /https?:\/\/[^\s]{30,}/i, // long URLs
  /(\b\w+\.(?:com|net|org|info|biz)\b.*){3,}/i, // 3+ domains in one message
];

function isSpam(message: string): boolean {
  return SPAM_PATTERNS.some((re) => re.test(message));
}

export async function POST(req: NextRequest) {
  let body: { name?: unknown; email?: unknown; message?: unknown; website?: unknown; _ts?: unknown } = {};

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill "website", humans don't
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ success: true }); // silently discard
  }

  // Timing check: reject submissions that arrive in under 3 seconds (bots)
  const ts = typeof body._ts === "string" ? parseInt(body._ts, 10) : 0;
  if (!ts || Date.now() - ts < 3000) {
    return NextResponse.json({ success: true }); // silently discard
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  if (isSpam(message)) {
    return NextResponse.json({ success: true }); // silently discard
  }

  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL ?? "hello@smehdi.dev";

  if (!resendKey) {
    return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <noreply@smehdi.dev>",
      to: notifyEmail,
      reply_to: email,
      subject: `New enquiry from ${name}`,
      html: `
        <h2>New portfolio enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${message}</p>
      `,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
