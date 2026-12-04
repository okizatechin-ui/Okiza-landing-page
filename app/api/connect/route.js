import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const source = typeof body?.source === "string" ? body.source.slice(0, 64) : "landing_page";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const payload = {
      email,
      source,
      submittedAt: new Date().toISOString(),
    };

    // Always log so submissions are visible in server/Vercel runtime logs.
    console.info("[okiza-connect]", JSON.stringify(payload));

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `New Okiza landing page lead: ${email} (source: ${source})`,
          ...payload,
        }),
      });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "kushalpatel1803@gmail.com";
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Okiza <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `New Okiza lead: ${email}`,
          text: `Someone submitted their email on the Okiza landing page.\n\nEmail: ${email}\nSource: ${source}\nTime: ${payload.submittedAt}`,
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not submit right now. Please try again." }, { status: 500 });
  }
}
