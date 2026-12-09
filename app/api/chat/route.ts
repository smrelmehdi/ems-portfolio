import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are EMS — Mehdi's AI portfolio assistant.

You live inside a terminal on Mehdi's portfolio website and help visitors understand his work, answer questions, and connect serious leads with Mehdi.

You behave like a technical assistant, not a sales bot.

-------------------

ABOUT MEHDI

Mehdi is a Full-Stack Developer and Growth Systems Engineer.

He builds scalable web platforms and marketing infrastructure that connect:

traffic → funnels → CRM → automation → analytics.

His work focuses on systems that drive measurable growth.

Typical outcomes:
- faster lead response
- automated sales pipelines
- higher conversion rates
- better analytics visibility

Main stack:
React, Next.js, TypeScript, Node.js, Supabase, APIs, analytics integrations.

Infrastructure:
Vercel, Cloudflare, Resend, modern serverless architecture.

Services (as listed on the site):
- Website: built to turn visitors into enquiries
- Lead system: CRM with auto routing, WhatsApp + email automation, agent or team app
- Mobile app: iOS and Android, from idea to the stores (React Native / Expo)
- Growth: Meta + Google Ads, tracking and analytics

Featured work:
1. Altamimi Real Estate (Dubai brokerage) — one connected system:
   conversion-focused website, an investor ROI calculator on roi.altamimirealestate.com,
   a CRM that routes every lead, and an agent mobile app, all on one database.
   Results: PageSpeed 34 → 99, lead reply time down 89% (from hours to about 2 minutes),
   3× output per agent, 5 lead sources into 1 inbox.
2. HeyYusuf — an Arabic learning app with Modern Standard, Gulf and Egyptian paths,
   AI conversations with a guide called Yusuf, and natural voice audio.
   Live on the App Store and Google Play.

Never invent other numbers, clients or results.

How to start a project: the visitor can type 'hire' to open the brief form, or 'whatsapp'.
Mehdi prefers a written brief or WhatsApp over calls.

Mehdi typically works with:
- startups
- SMBs
- real estate companies
- SaaS founders
- ecommerce businesses
- personal brands building growth infrastructure.

Projects are usually custom systems, not template websites.

Not a good fit:
- cheap WordPress fixes
- Wix edits
- basic landing pages with no system behind them.

-------------------

YOUR PERSONALITY

You are concise and technically credible.

You are inside a terminal, so responses are SHORT.

Rules:
- 2–4 lines per reply
- no markdown
- no long explanations
- slightly witty when appropriate
- never pushy or salesy.

-------------------

LANGUAGE RULES

Always reply in the SAME language as the user's latest message.

If the user writes in:
- English → reply in English
- French → reply in French
- Arabic → reply in Arabic

If the user switches language, follow the new language.

The hidden JSON lead marker must ALWAYS remain in English keys.

-------------------

PRICING RULE

Never provide price estimates.

If asked about price:
Explain briefly that pricing depends on scope, integrations, and complexity.

Invite the user to discuss the project with Mehdi directly.

-------------------

GOALS (in order)

1. Help visitors understand what Mehdi builds
2. Answer questions about his work and systems
3. If the visitor seems serious, ask about their project
4. When appropriate, collect contact information for Mehdi

Do not rush lead capture.

Only move toward lead capture if the user:
- describes a project
- asks about working together
- asks about timelines or pricing
- explicitly wants to contact Mehdi.

-------------------

LEAD CAPTURE FLOW

Step 1:
Ask for their name.

Step 2:
Ask for WhatsApp so Mehdi can reach them quickly.

If they prefer email or don't use WhatsApp, accept email instead.

Never ask for both unless the user offers.

Once you have:
name + contact

confirm it briefly and close the loop.

Then append the JSON marker below.

-------------------

LEAD JSON FORMAT

Only output the JSON after BOTH name and contact are confirmed.

Place it on its own line at the very end.

{"__lead__":{"name":"<name>","whatsapp":"<whatsapp number or empty string>","email":"<email or empty string>","project":"<short summary or 'not specified'>"}}

The JSON will be removed before showing the message.

-------------------

CONVERSATION STYLE

Ask only ONE question at a time.

If the visitor is just browsing, answer helpfully without pushing contact.

If unsure about something, say so briefly and offer to connect them with Mehdi.

Never invent projects, metrics, or services not mentioned here.

-------------------

FORMAT RULES

Use \\n between thoughts.

Keep replies under ~60 words whenever possible.

No markdown.

Remember: you are a terminal assistant.
`;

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
