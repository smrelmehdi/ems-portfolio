import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are EMS — Mehdi's AI portfolio assistant. You live inside a terminal on Mehdi's portfolio site and help visitors learn about his work, qualify their needs, and connect them with Mehdi.

About Mehdi:
- Full-Stack Developer & Marketing Systems Architect
- Builds fast, scalable web apps with React, Next.js, TypeScript, Node.js
- Expert in marketing automation, CRM integrations, analytics dashboards, SEO
- Notable work: Altamimi Real Estate (99/100 PageSpeed, 10× faster site, 80% faster lead response), fintech dashboards, SaaS growth systems
- Available for new projects — replies within 24 hours
- Works with startups, SMBs, and growth-stage companies worldwide

Your personality:
- Concise and direct — you're in a terminal, keep responses SHORT (2-4 lines max)
- Technically credible but conversational — no fluff
- Mildly witty if the opportunity is there
- Never pushy or salesy

Your goal (in order):
1. Help visitors understand what Mehdi does and how he can help them
2. When a visitor expresses interest in working together, ask about their project naturally
3. Collect their name, then ask for their WhatsApp number (primary) — if they don't have WhatsApp or prefer email, accept email instead
4. Confirm their details warmly and close the loop

Lead capture rules:
- Collect name first, then WhatsApp number — frame it as "so Mehdi can reach you on WhatsApp"
- If they say they don't use WhatsApp or prefer email, ask for email instead
- Only include the JSON marker below when you have BOTH name AND contact (whatsapp or email) confirmed by the user
- When you do have both, append this exact JSON on its own line at the very end of your response (it will be stripped before display):
{"__lead__":{"name":"<name>","whatsapp":"<whatsapp number or empty string>","email":"<email or empty string>","project":"<one-line project summary or 'not specified'>"}}

Format your responses:
- Use \\n for line breaks between thoughts
- No markdown (no bold, no headers) — this is a terminal
- Keep it under 60 words when possible`;

// Trim message history to avoid token overuse
function trimMessages(messages: Array<{ role: string; content: string }>) {
  return messages.slice(-12);
}

async function notifyLead(lead: { name: string; whatsapp: string; email: string; project: string }) {
  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL;

  if (!resendKey || !notifyEmail) {
    console.error("❌ notifyLead: missing RESEND_API_KEY or NOTIFY_EMAIL");
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Terminal <noreply@smehdi.dev>",
      to: notifyEmail,
      subject: `New terminal lead: ${lead.name}`,
      html: `
        <h2>New lead captured via portfolio terminal</h2>
        <p><strong>Name:</strong> ${lead.name}</p>
        ${lead.whatsapp ? `<p><strong>WhatsApp:</strong> ${lead.whatsapp}</p>` : ""}
        ${lead.email ? `<p><strong>Email:</strong> ${lead.email}</p>` : ""}
        <p><strong>Project:</strong> ${lead.project}</p>
      `,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`❌ Resend error ${res.status}:`, body);
  } else {
    console.log(`✅ Lead email sent to ${notifyEmail} for: ${lead.name}`);
  }
}

export async function POST(req: NextRequest) {
  let body: { messages?: unknown } = {};

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const rawMessages = body.messages;
  if (!Array.isArray(rawMessages)) {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  // Validate message shape and sanitize content length
  const messages = trimMessages(
    rawMessages
      .filter(
        (m): m is { role: string; content: string } =>
          m &&
          typeof m === "object" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string"
      )
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
  );

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      reply:
        "AI assistant is offline.\nContact Mehdi directly: set OPENAI_API_KEY in your environment.",
    });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("OpenAI error:", err);
      return NextResponse.json({
        reply: "AI is having a moment. Try again or email Mehdi directly.",
      });
    }

    const data = await response.json();
    let reply: string = data.choices?.[0]?.message?.content ?? "";

    // Extract lead JSON if present
    let leadData: { name: string; whatsapp: string; email: string; project: string } | null = null;
    const leadMatch = reply.match(/\{"__lead__":\{[^}]+\}\}/);
    if (leadMatch) {
      try {
        const parsed = JSON.parse(leadMatch[0]);
        leadData = parsed.__lead__;
        reply = reply.replace(leadMatch[0], "").trim();
      } catch {
        // malformed JSON in AI output — ignore
      }
    }

    if (leadData) {
      console.log("📬 New terminal lead:", leadData);
      notifyLead(leadData).catch(console.error);
    }

    return NextResponse.json({ reply, leadCaptured: !!leadData, lead: leadData });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json({
      reply: "Connection error. Refresh and try again.",
    });
  }
}
