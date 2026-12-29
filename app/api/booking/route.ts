import { NextResponse } from "next/server";

const TO_EMAIL =
  process.env.BOOKING_TO_EMAIL || "devimahindipanditpuja@gmail.com";
const FROM_EMAIL =
  process.env.BOOKING_FROM_EMAIL || "onboarding@resend.dev";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 3;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const name = cleanText(body.name, 100);
  const phone = cleanText(body.phone, 20);
  const date = cleanText(body.date, 30);
  const location = cleanText(body.location, 200);
  const selectedPuja = cleanText(body.selectedPuja, 120) || "Puja Service";
  const message = cleanText(body.message, 1000);

  if (!name || !phone || !date || !location) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 10) {
    return NextResponse.json(
      { error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 }
    );
  }

  const text = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Date: ${date}`,
    `Location: ${location}`,
    `Puja: ${selectedPuja}`,
    message ? `Message: ${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      subject: `Puja Booking: ${selectedPuja} - ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Could not send booking email. Please call directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, mode: "resend" });
}