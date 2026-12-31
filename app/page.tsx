"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { pujaServices, PujaItem } from "../data/pujas";
import { bengaluruLocations } from "../data/locations";
import { trackBookingConversion } from "../components/GoogleTag";

const GALLERY_COUNT = 12;
const PHONE = "+919187582633";
const PHONE_DISPLAY = "+91 9187582633";
const WHATSAPP_URL = "https://wa.me/919187582633";
const GENERAL_WHATSAPP_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Namaste Pandit Pradeep Shastri Ji, I want to book a Hindi Pandit in Bengaluru. Please share muhurat, samagri, and dakshina details."
)}`;
const CONTACT_EMAIL = "devimahindipanditpuja@gmail.com";

const BTN_EFFECT =
  "relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] hover:shadow-[0_10px_28px_-6px_rgba(251,146,60,0.55)] before:content-[''] before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent";

const WA_BTN_EFFECT =
  "relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] hover:shadow-[0_10px_28px_-6px_rgba(16,185,129,0.6)] before:content-[''] before:absolute before:inset-0 before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/devimahindipanditpuja/",
    className: "from-pink-600 to-purple-600",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596700957339",
    className: "bg-blue-600 hover:bg-blue-500",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCrB6CsekDUoVCNX1OlAgkMw",
    className: "bg-red-600 hover:bg-red-500",
  },
];

function getPujaPriority(title: string) {
  const t = title.toLowerCase();
  if (t.includes("satyanarayan")) return 1;
  if (t.includes("marriage") || t.includes("vivah") || t.includes("rudrabhishek")) return 2;
  if (t.includes("griha pravesh") || t.includes("grih pravesh")) return 3;
  return 4;
}

const ORDERED_PUJAS: PujaItem[] = [...pujaServices].sort(
  (a, b) => getPujaPriority(a.title) - getPujaPriority(b.title)
);

function SocialIcon({ name, className = "w-4 h-4" }: { name: string; className?: string }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const FAQS = [
  {
    q: "How do I book a Hindi Pandit in Bengaluru with Pandit Pradeep Shastri?",
    a: `Tap the WhatsApp button for quick confirmation, or submit the form below to send your request to ${CONTACT_EMAIL}.`,
  },
  {
    q: "Does Pandit ji bring all necessary puja samagri?",
    a: "On request, Pandit Pradeep Shastri shares a samagri checklist and can arrange key ritual items anywhere in Bengaluru.",
  },
  {
    q: "Which areas in Bengaluru do you cover?",
    a: "Whitefield, Electronic City, Marathahalli, HSR Layout, Koramangala, Indiranagar, Sarjapur Road, Yelahanka, Hebbal, and surrounding neighbourhoods.",
  },
  {
    q: "What is Pandit Pradeep Shastri's qualification and experience?",
    a: "He holds a Shastri degree from Balanand Ashram, Deoghar, with over 20 years of experience conducting Vedic rituals.",
  },
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  date: "",
  location: "",
  selectedPuja: ORDERED_PUJAS[0]?.title ?? "Satyanarayan Puja",
  message: "",
};

export default function Home() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showAllGallery, setShowAllGallery] = useState(false);
  const [showAllPujas, setShowAllPujas] = useState(false);
  const [slide, setSlide] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (showAllGallery) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % GALLERY_COUNT);
    }, 3000);
    return () => clearInterval(timer);
  }, [showAllGallery]);

  const toggleDesc = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const buildPujaWhatsAppMessage = (pujaTitle: string) => {
    const puja = pujaTitle.trim();
    const name = formData.name.trim();
    const location = formData.location.trim();
    const date = formData.date.trim();

    const lines = [
      `Namaste Pandit Pradeep Shastri Ji, I want to book ${puja} in Bengaluru.`,
      location ? `Area: ${location}, Bengaluru` : "Area: Bengaluru",
      date ? `Date: ${date}` : null,
      name ? `Name: ${name}` : null,
      "Please share muhurat, samagri, and dakshina details.",
    ].filter(Boolean);

    return lines.join("\n");
  };

  const buildPujaWhatsAppUrl = (pujaTitle: string) =>
    `${WHATSAPP_URL}?text=${encodeURIComponent(buildPujaWhatsAppMessage(pujaTitle))}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || `Could not submit booking. Please call ${PHONE_DISPLAY}.`,
        });
        return;
      }

      trackBookingConversion();
      setStatus({
        type: "ok",
        text: "Booking request sent. Pandit Pradeep Shastri's team will reach out shortly.",
      });
      setFormData(EMPTY_FORM);
    } catch {
      setStatus({
        type: "error",
        text: `Network error while sending request. Please call ${PHONE_DISPLAY}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openWhatsApp = (pujaTitle: string) => {
    window.open(buildPujaWhatsAppUrl(pujaTitle), "_blank", "noopener,noreferrer");
  };

  const prevSlide = (slide - 1 + GALLERY_COUNT) % GALLERY_COUNT;
  const nextSlide = (slide + 1) % GALLERY_COUNT;
  const visiblePujas = showAllPujas ? ORDERED_PUJAS : ORDERED_PUJAS.slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0800] via-[#240c02] to-[#140600] text-amber-50 relative overflow-x-hidden font-sans selection:bg-amber-500 selection:text-black pb-24">
      <header className="bg-[#2b0f04]/95 border-b border-orange-500/30 sticky top-0 z-40 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center text-sm gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-amber-200 font-medium">
              <MapPin className="w-4 h-4 mr-1 text-orange-400" /> Bengaluru, Karnataka
            </span>
            <span className="hidden md:flex items-center text-amber-200 font-medium">
              <Clock className="w-4 h-4 mr-1 text-orange-400" /> 24x7 Vedic Services
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 mr-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className={`p-1.5 rounded-full bg-orange-950/80 text-amber-300 hover:text-white hover:bg-orange-700 border border-orange-500/30 ${BTN_EFFECT}`}
                >
                  <SocialIcon name={item.name} className="w-4 h-4" />
                </a>
              ))}
            </div>

            <a
              href={`tel:${PHONE}`}
              className={`flex items-center whitespace-nowrap text-black bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 hover:opacity-95 px-3.5 py-1.5 rounded-full font-extrabold shadow ${BTN_EFFECT}`}
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 shrink-0" /> {PHONE_DISPLAY}
            </a>
            <a
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center whitespace-nowrap text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 rounded-full font-bold shadow ${WA_BTN_EFFECT}`}
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5 shrink-0" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative z-10 py-16 md:py-24 px-4 bg-gradient-to-b from-[#381203] via-[#240c02] to-[#1a0800] border-b border-orange-500/25">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block bg-orange-500/20 text-orange-300 border border-orange-400/40 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide shadow-sm">
              North Indian Hindi Pandit in Bengaluru
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-white drop-shadow-md leading-tight">
              Devi Ma Hindi Pandit Puja{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-300">
                Services
              </span>
            </h1>
            <p className="text-base md:text-lg text-amber-100/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Book authentic Vedic rituals across Bengaluru with Pandit Pradeep Shastri — performed with traditional pronunciation, clear guidance, and care.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#pujas"
                className={`bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 hover:opacity-95 text-black font-extrabold px-8 py-3.5 rounded-xl shadow-lg ${BTN_EFFECT}`}
              >
                Explore All Pujas
              </a>
              <a
                href="#booking-form"
                className={`bg-[#381203] hover:bg-[#4d1904] text-amber-300 border border-orange-400/50 font-bold px-8 py-3.5 rounded-xl shadow-lg ${BTN_EFFECT}`}
              >
                Book Puja Online
              </a>
            </div>
          </div>
        </section>

        <section id="profile" className="relative z-10 py-16 px-4 max-w-6xl mx-auto">
          <div className="bg-[#2b0f04]/95 border border-orange-500/40 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-md">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="text-center md:text-left">
                <div className="w-48 h-60 mx-auto md:mx-0 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-300 p-1 shadow-xl overflow-hidden flex items-center justify-center bg-[#1a0800]">
                  <img
                    src="/pandit/pandit.jpg"
                    alt="Pandit Pradeep Shastri - Hindi Pandit in Bengaluru"
                    width={192}
                    height={240}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                <div className="mt-4 inline-flex items-center bg-orange-500/20 text-amber-300 border border-orange-500/40 px-3.5 py-1.5 rounded-lg text-xs font-bold">
                  <Award className="w-4 h-4 mr-1.5 text-orange-400" /> 20+ Years Vedic Experience
                </div>
              </div>

              <div className="md:col-span-2">
                <h2 className="text-3xl font-bold text-white mb-1">Pandit Pradeep Shastri</h2>
                <p className="text-orange-400 font-semibold mb-4 text-lg">Shastri, Balanand Ashram, Deoghar</p>
                <p className="text-amber-100/90 leading-relaxed mb-6">
                  Trained at Balanand Ashram in Deoghar, Pandit Pradeep Shastri has spent over 20 years conducting North Indian Vedic rituals across Bengaluru — from housewarmings and katha to weddings and last rites.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-amber-100 mb-6">
                  <div className="flex items-center bg-[#1a0800]/80 p-3 rounded-xl border border-orange-500/30">
                    <BookOpen className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
                    <span>Education: Shastri (Balanand Ashram, Deoghar)</span>
                  </div>
                  <div className="flex items-center bg-[#1a0800]/80 p-3 rounded-xl border border-orange-500/30">
                    <Clock className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
                    <span>Experience: 20+ Years in Bengaluru</span>
                  </div>
                  <div className="flex items-center bg-[#1a0800]/80 p-3 rounded-xl border border-orange-500/30">
                    <Phone className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
                    <span>Direct Contact: {PHONE_DISPLAY}</span>
                  </div>
                  <div className="flex items-center bg-[#1a0800]/80 p-3 rounded-xl border border-orange-500/30">
                    <Mail className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
                    <span>Email: {CONTACT_EMAIL}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 mr-1">
                    Connect with Pandit Ji:
                  </span>
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 ${
                        item.name === "Instagram" ? `bg-gradient-to-r ${item.className}` : item.className
                      } hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-full shadow ${BTN_EFFECT}`}
                    >
                      <SocialIcon name={item.name} className="w-4 h-4" /> {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="locations"
          className="relative z-10 py-16 px-4 bg-gradient-to-b from-[#240c02]/80 to-[#1a0800] border-y border-orange-500/25"
        >
          <div className="max-w-6xl mx-auto text-center">
            <span className="text-amber-400 font-semibold tracking-wider uppercase text-sm bg-orange-500/15 px-4 py-1 rounded-full border border-orange-400/30">
              Service Coverage Across Bengaluru
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-3">
              Hindi Pandit Services in All Major Areas of Bengaluru
            </h2>
            <p className="text-amber-100/80 max-w-2xl mx-auto mb-10 text-sm md:text-base">
              Pick your locality to view local puja options and book doorstep service.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
              {bengaluruLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/${loc.slug}`}
                  className={`bg-[#2b0f04] hover:bg-orange-900/60 border border-orange-500/35 hover:border-amber-400 rounded-xl p-3.5 flex items-center justify-center gap-2 shadow-md group ${BTN_EFFECT}`}
                >
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 group-hover:scale-110 transition" />
                  <span className="text-amber-50 font-medium text-xs md:text-sm">Pandit in {loc.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 py-16 px-4 max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Glimpse of Performed Rituals</h2>
          <p className="text-amber-200/80 max-w-xl mx-auto mb-10">
            Vedic ceremonies conducted for families across Bengaluru.
          </p>

          {!showAllGallery ? (
            <div className="relative">
              <div className="flex justify-center items-center gap-3 md:gap-6 overflow-hidden py-4">
                <div className="w-1/4 md:w-1/5 h-36 md:h-52 rounded-xl overflow-hidden opacity-60 transform scale-95 shadow-md border border-orange-500/30">
                  <img
                    src={`/gallery/${prevSlide + 1}.jpeg`}
                    alt="Previous puja ritual in Bengaluru"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-1/2 md:w-2/5 h-48 md:h-72 rounded-2xl overflow-hidden shadow-2xl transform scale-105 z-10 border-2 border-orange-400">
                  <img
                    src={`/gallery/${slide + 1}.jpeg`}
                    alt="Puja ceremony highlight"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-1/4 md:w-1/5 h-36 md:h-52 rounded-xl overflow-hidden opacity-60 transform scale-95 shadow-md border border-orange-500/30">
                  <img
                    src={`/gallery/${nextSlide + 1}.jpeg`}
                    alt="Next puja glimpse"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAllGallery(true)}
                className={`mt-8 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 hover:opacity-95 text-black font-extrabold px-8 py-3 rounded-full shadow-lg inline-flex items-center text-sm md:text-base ${BTN_EFFECT}`}
              >
                See all previous puja photo <ChevronDown className="w-4 h-4 ml-2" />
              </button>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
                {Array.from({ length: GALLERY_COUNT }, (_, idx) => {
                  const num = idx + 1;
                  return (
                    <div
                      key={num}
                      className="relative overflow-hidden rounded-2xl border border-orange-500/35 bg-[#2b0f04] shadow-lg h-44"
                    >
                      <img
                        src={`/gallery/${num}.jpeg`}
                        alt={`Performed Vedic ritual ${num}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowAllGallery(false)}
                className={`bg-[#381203] hover:bg-[#4d1904] text-amber-300 border border-orange-400/50 font-semibold px-8 py-3 rounded-full shadow-lg inline-flex items-center text-sm md:text-base ${BTN_EFFECT}`}
              >
                Show Less <ChevronUp className="w-4 h-4 ml-2" />
              </button>
            </div>
          )}
        </section>

        <section id="pujas" className="relative z-10 py-16 px-4 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">Vedic Services</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-1 mb-3">
              Sacred Puja Services in Bengaluru
            </h2>
            <p className="text-amber-200/80 max-w-2xl mx-auto">
              North Indian Hindi pujas and sanskars conducted by Pandit Pradeep Shastri.
            </p>
          </div>

          <div
            className={`grid ${
              showAllPujas ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2 max-w-4xl mx-auto"
            } gap-6`}
          >
            {visiblePujas.map((puja: PujaItem) => {
              const expanded = Boolean(expandedIds[puja.id]);
              return (
                <article
                  key={puja.id}
                  className="bg-[#2b0f04]/95 border border-orange-500/35 rounded-2xl p-6 flex flex-col justify-between shadow-xl hover:border-orange-400 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="h-44 rounded-xl bg-[#1a0800] border border-orange-500/25 mb-4 overflow-hidden">
                      <img
                        src={puja.image}
                        alt={`${puja.title} in Bengaluru`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-orange-300 mb-2">{puja.title}</h3>
                    <p className={`text-amber-100/90 text-sm leading-relaxed ${expanded ? "" : "line-clamp-3"}`}>
                      {puja.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleDesc(puja.id)}
                      className="text-orange-400 text-xs font-bold mt-2 hover:underline transition-transform duration-200 hover:translate-x-0.5"
                    >
                      {expanded ? "See Less" : "See More..."}
                    </button>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-orange-500/25 mt-4">
                    <button
                      type="button"
                      onClick={() => openWhatsApp(puja.title)}
                      className={`w-full flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-sm shadow ${WA_BTN_EFFECT}`}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" /> Book via WhatsApp
                    </button>
                    <a
                      href="#booking-form"
                      onClick={() => setFormData((prev) => ({ ...prev, selectedPuja: puja.title }))}
                      className={`w-full flex items-center justify-center bg-orange-500/15 hover:bg-orange-500/25 text-amber-300 border border-orange-400/40 font-bold py-2.5 px-4 rounded-xl text-sm ${BTN_EFFECT}`}
                    >
                      <Calendar className="w-4 h-4 mr-2" /> Book via Form
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setShowAllPujas((prev) => !prev)}
              className={`bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 hover:opacity-95 text-black font-extrabold px-8 py-3.5 rounded-full shadow-xl inline-flex items-center text-sm md:text-base ${BTN_EFFECT}`}
            >
              {showAllPujas ? (
                <>
                  Show Less Puja List <ChevronUp className="w-5 h-5 ml-2" />
                </>
              ) : (
                <>
                  See More Puja List ({ORDERED_PUJAS.length - 2} More) <ChevronDown className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </div>
        </section>

        <section id="booking-form" className="relative z-10 py-16 px-4 max-w-3xl mx-auto">
          <div className="bg-[#2b0f04]/95 border border-orange-400/45 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-md">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Book Your Puja Online</h2>
              <p className="text-orange-300 text-sm">
                Share your date and locality to request booking confirmation.
              </p>
            </div>

            {status && (
              <div
                role="status"
                className={`mb-6 p-4 rounded-xl text-sm text-center font-medium border ${
                  status.type === "ok"
                    ? "bg-emerald-900/50 border-emerald-400 text-emerald-200"
                    : "bg-red-950/60 border-red-400 text-red-200"
                }`}
              >
                {status.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="puja-select" className="block text-xs font-semibold text-amber-200 mb-1">
                  Select Puja Service
                </label>
                <select
                  id="puja-select"
                  value={formData.selectedPuja}
                  onChange={(e) => setFormData((prev) => ({ ...prev, selectedPuja: e.target.value }))}
                  className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-orange-400 outline-none"
                >
                  {ORDERED_PUJAS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label htmlFor="user-name" className="block text-xs font-semibold text-amber-200 mb-1">
                    Your Full Name
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full min-w-0 box-border bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-orange-400 outline-none"
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="user-phone" className="block text-xs font-semibold text-amber-200 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="user-phone"
                    type="tel"
                    required
                    placeholder="Enter mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    className="w-full min-w-0 box-border bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-orange-400 outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label htmlFor="puja-date" className="block text-xs font-semibold text-amber-200 mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="puja-date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                    className="block w-full min-w-0 max-w-full box-border bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-orange-400 outline-none [color-scheme:dark]"
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor="puja-location" className="block text-xs font-semibold text-amber-200 mb-1">
                    Bengaluru Location / Address
                  </label>
                  <input
                    id="puja-location"
                    type="text"
                    required
                    placeholder="e.g. Whitefield, Sarjapur, Electronic City"
                    value={formData.location}
                    onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                    className="w-full min-w-0 box-border bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-orange-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="puja-msg" className="block text-xs font-semibold text-amber-200 mb-1">
                  Additional Message / Requirements
                </label>
                <textarea
                  id="puja-msg"
                  rows={3}
                  placeholder="Muhurat preference, samagri notes, or family tradition..."
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-[#1a0800] border border-orange-500/30 rounded-xl px-4 py-3 text-white text-sm focus:border-orange-400 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 hover:opacity-95 disabled:opacity-60 text-black font-extrabold py-3.5 rounded-xl shadow-lg flex items-center justify-center text-base ${BTN_EFFECT}`}
              >
                <Send className="w-5 h-5 mr-2" /> {submitting ? "Sending..." : "Submit Booking Request"}
              </button>
            </form>
          </div>
        </section>

        <section className="relative z-10 py-16 px-4 max-w-4xl mx-auto border-t border-orange-500/25">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Frequently Asked Questions</h2>
            <p className="text-amber-200/80">Common questions about booking in Bengaluru.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="bg-[#2b0f04]/90 border border-orange-500/30 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-orange-300 mb-2">{item.q}</h3>
                <p className="text-amber-100/90 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative z-10 py-12 px-4 max-w-4xl mx-auto border-t border-orange-500/25 text-amber-200/75 text-xs">
          <h3 className="text-orange-300 font-bold text-sm mb-2">Privacy Policy & Terms of Service</h3>
          <p className="leading-relaxed">
            Booking details shared on devimahindipanditpuja.com are used only to coordinate ritual scheduling with Pandit Pradeep Shastri in Bengaluru and are not shared with third parties. Availability depends on muhurat and prior bookings.
          </p>
        </section>
      </main>

      <footer className="relative z-10 bg-[#120400] border-t border-orange-500/30 py-10 px-4 pb-28 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-amber-200/80">
          <div className="text-center md:text-left">
            <p className="text-white font-bold text-lg mb-1">Devi Ma Hindi Pandit Puja</p>
            <p>North Indian Hindi Pandit in Bengaluru | Email: {CONTACT_EMAIL}</p>

            <div className="flex justify-center md:justify-start items-center space-x-3 mt-4">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className={`p-2 rounded-full bg-[#2b0f04] text-amber-300 hover:text-white border border-orange-500/30 ${BTN_EFFECT}`}
                >
                  <SocialIcon name={item.name} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-[#2b0f04] border border-orange-500/40 px-6 py-3 rounded-2xl text-amber-200 font-medium shadow-lg">
            <p className="text-white font-bold">Devi Ma Hindi Pandit Puja Services</p>
            <p className="text-xs text-orange-300 mt-0.5">Vedic Rituals in Bengaluru</p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-3 left-3 right-3 z-50 pointer-events-none">
        <div className="max-w-xl mx-auto bg-[#1a0800]/95 border border-orange-500/45 rounded-2xl p-2 shadow-[0_12px_35px_rgba(0,0,0,0.75)] backdrop-blur-md grid grid-cols-2 gap-2.5 pointer-events-auto">
          <a
            href={`tel:${PHONE}`}
            aria-label="Call Pandit Pradeep Shastri"
            className={`flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 text-black py-2.5 px-3 rounded-xl shadow ${BTN_EFFECT}`}
          >
            <Phone className="w-5 h-5 shrink-0 stroke-[2.4]" />
            <span className="leading-tight text-left">
              <span className="block text-sm font-extrabold">Call Now</span>
              <span className="block text-[10px] font-semibold opacity-85">Instant booking</span>
            </span>
          </a>
          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Pandit Ji"
            className={`flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-3 rounded-xl shadow ${WA_BTN_EFFECT}`}
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span className="leading-tight text-left">
              <span className="block text-sm font-extrabold">WhatsApp</span>
              <span className="block text-[10px] font-medium text-emerald-100">Chat with Pandit Ji</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}