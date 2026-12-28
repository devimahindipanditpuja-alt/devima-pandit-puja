import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, date, location, selectedPuja, message } = body;

    if (!name || !phone || !date || !location) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const toEmail = "devimahindipanditpuja@gmail.com";
    const subject = `Puja Booking: ${selectedPuja || "Puja Service"} - ${name}`;
    const text = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Date: ${date}`,
      `Location: ${location}`,
      `Puja: ${selectedPuja || ""}`,
      `Message: ${message || ""}`,
    ].join("\n");

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.BOOKING_FROM_EMAIL || "onboarding@resend.dev";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ from: fromEmail, to: [toEmail], subject, text }),
      });
      if (!resendRes.ok) {
        return NextResponse.json({ error: "Email provider failed" }, { status: 502 });
      }
      return NextResponse.json({ ok: true, mode: "resend" });
    }

    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toEmail, subject, text, ...body }),
      });
      if (!hookRes.ok) {
        return NextResponse.json({ error: "Webhook failed" }, { status: 502 });
      }
      return NextResponse.json({ ok: true, mode: "webhook" });
    }

    return NextResponse.json({ error: "No email provider configured" }, { status: 501 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
