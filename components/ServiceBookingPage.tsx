"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { PujaItem } from "../data/pujas";
import { trackBookingConversion } from "./GoogleTag";

const PHONE = "+919187582633";
const PHONE_DISPLAY = "+91 9187582633";
const WHATSAPP_URL = "https://wa.me/919187582633";

export default function ServiceBookingPage({
  puja,
  locationName = "Bengaluru",
}: {
  puja: PujaItem;
  locationName?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState(locationName === "Bengaluru" ? "" : locationName);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          date,
          location: location || locationName,
          selectedPuja: puja.title,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || `Booking failed. Please call ${PHONE_DISPLAY}.`,
        });
        return;
      }

      trackBookingConversion();
      setStatus({
        type: "ok",
        text: "Booking request sent. Pandit Pradeep Shastri's team will contact you shortly.",
      });
      setName("");
      setPhone("");
      setDate("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: `Network error. Please call ${PHONE_DISPLAY}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Pandit Pradeep Shastri Ji, I want to book "${puja.title}" in ${location || locationName}.`
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0800] via-[#240c02] to-[#140600] text-amber-50">
      <header className="bg-[#2b0f04]/95 border-b border-orange-500/30 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-3 text-sm">
          <Link href="/" className="font-bold text-white hover:text-amber-300 transition">
            Devi Ma Hindi Pandit Puja
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center whitespace-nowrap bg-gradient-to-r from-amber-400 to-orange-400 text-black font-extrabold px-3.5 py-1.5 rounded-full"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 shrink-0" /> {PHONE_DISPLAY}
            </a>
            <a
              href={`${WHATSAPP_URL}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center whitespace-nowrap bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-1.5 rounded-full"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5 shrink-0" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        <div className="bg-[#2b0f04]/95 border border-orange-500/35 rounded-3xl p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center shadow-2xl">
          <div>
            <span className="inline-flex items-center text-xs font-semibold bg-orange-500/20 text-amber-300 border border-orange-400/40 px-3 py-1 rounded-full mb-4">
              <MapPin className="w-3.5 h-3.5 mr-1" /> {locationName}, Bengaluru
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              {puja.title} in {locationName}
            </h1>
            <p className="text-amber-100/90 leading-relaxed mb-6">{puja.description}</p>
            <div className="space-y-2 text-sm text-amber-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Pandit Pradeep Shastri (Shastri, Balanand Ashram, Deoghar)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>20+ years Vedic experience & samagri guidance</span>
              </div>
            </div>
          </div>

          <div className="h-64 rounded-2xl overflow-hidden border border-orange-500/30 bg-[#1a0800]">
            <img
              src={puja.image}
              alt={`${puja.title} in ${locationName}`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <section
          id="booking-form"
          className="bg-[#2b0f04]/95 border border-orange-400/40 rounded-3xl p-6 md:p-10 max-w-3xl mx-auto shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-amber-400" /> Book {puja.title}
          </h2>
          <p className="text-sm text-amber-200/80 mb-6">
            Submit your date and Bengaluru address for confirmation.
          </p>

          {status && (
            <div
              className={`mb-5 p-4 rounded-xl text-sm border ${
                status.type === "ok"
                  ? "bg-emerald-950/60 border-emerald-400 text-emerald-200"
                  : "bg-red-950/60 border-red-400 text-red-200"
              }`}
            >
              {status.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm"
              />
              <input
                type="text"
                required
                placeholder="Bengaluru Locality / Address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Muhurat preference or samagri notes..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 text-black font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> {submitting ? "Sending..." : "Submit Booking Request"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}