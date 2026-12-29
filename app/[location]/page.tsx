import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { bengaluruLocations } from "../../data/locations";
import { pujaServices } from "../../data/pujas";

const SITE_URL = "https://devimahindipanditpuja.com";
const PHONE = "+919187582633";

type Props = {
  params: Promise<{ location: string }>;
};

function waUrl(message: string) {
  return `https://wa.me/919187582633?text=${encodeURIComponent(message)}`;
}

export async function generateStaticParams() {
  return bengaluruLocations.map((loc) => ({
    location: loc.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params;
  const loc = bengaluruLocations.find((l) => l.slug === location);
  if (!loc) return {};

  const title = `Hindi Pandit in ${loc.name}, Bengaluru | Pandit Pradeep Shastri`;
  const description = `North Indian Hindi Pandit Pradeep Shastri in ${loc.name}, Bengaluru for Griha Pravesh, Satyanarayan Puja, Rudrabhishek, Vivah Sanskar, and Vedic rituals.`;
  const canonical = `${SITE_URL}/${loc.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: "en_IN",
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { location } = await params;
  const loc = bengaluruLocations.find((l) => l.slug === location);

  if (!loc) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0800] via-[#240c02] to-[#140600] text-amber-50 font-sans">
      <header className="bg-[#2b0f04]/95 border-b border-orange-500/30 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center text-amber-300 hover:text-white font-semibold text-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="bg-amber-500 text-black font-bold px-3.5 py-1.5 rounded-full text-xs sm:text-sm flex items-center"
            >
              <Phone className="w-3.5 h-3.5 mr-1" /> 9187582633
            </a>
            <a
              href={waUrl(`Hello Pandit Ji, I need a Hindi Pandit in ${loc.name}, Bengaluru.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 text-white font-bold px-3.5 py-1.5 rounded-full text-xs sm:text-sm flex items-center"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-[#2b0f04]/90 border border-orange-500/40 rounded-3xl p-8 md:p-12 text-center shadow-2xl mb-12">
          <span className="inline-flex items-center bg-orange-500/20 text-orange-300 border border-orange-400/40 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4">
            <MapPin className="w-4 h-4 mr-1.5 text-orange-400" /> Doorstep Vedic Services in{" "}
            {loc.name}, Bengaluru
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            North Indian Hindi Pandit in{" "}
            <span className="text-amber-400">{loc.name}</span>
          </h1>
          <p className="text-amber-100/90 max-w-3xl mx-auto text-base md:text-lg mb-8 leading-relaxed">
            Pandit Pradeep Shastri conducts traditional Vedic pujas, havans, and sanskars
            at your home or office in <strong>{loc.name}, Bengaluru</strong>, with clear
            guidance on muhurat and samagri.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={waUrl(`Namaste Pandit Ji, I want to book a Puja in ${loc.name}, Bengaluru.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg flex items-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" /> Book Pandit in {loc.name}
            </a>
            <a
              href={`tel:${PHONE}`}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold px-8 py-3.5 rounded-xl shadow-lg flex items-center"
            >
              <Phone className="w-5 h-5 mr-2" /> Call +91 9187582633
            </a>
          </div>
        </div>

        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 text-center">
            Puja Services in {loc.name}
          </h2>
          <p className="text-amber-200/80 text-center mb-8 text-sm">
            Select a ritual below to view details and book in {loc.name}.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pujaServices.map((puja) => (
              <div
                key={puja.id}
                className="bg-[#2b0f04] border border-orange-500/35 rounded-2xl p-5 flex flex-col justify-between hover:border-orange-400 transition shadow-lg"
              >
                <div>
                  <div className="h-40 rounded-xl overflow-hidden mb-4 bg-[#1a0800]">
                    <img
                      src={puja.image}
                      alt={`${puja.title} in ${loc.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-orange-300 mb-2">
                    {puja.title} in {loc.name}
                  </h3>
                  <p className="text-amber-100/85 text-xs line-clamp-3 mb-4 leading-relaxed">
                    {puja.description}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-orange-500/20">
                  <Link
                    href={`/${loc.slug}/${puja.slug}`}
                    className="block w-full text-center bg-orange-500/20 hover:bg-orange-500/30 text-amber-300 border border-orange-400/40 font-bold py-2 rounded-xl text-xs transition"
                  >
                    View Details & Samagri
                  </Link>
                  <a
                    href={waUrl(
                      `Namaste Pandit Ji, I want to book "${puja.title}" in ${loc.name}, Bengaluru.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-xl text-xs transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5 mr-1.5" /> Instant WhatsApp Book
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-[#2b0f04]/80 border border-orange-500/30 rounded-2xl p-6 md:p-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <Award className="w-5 h-5 text-orange-400 mr-2" /> Why Families in {loc.name}{" "}
            Call Pandit Pradeep Shastri
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm text-amber-100/90">
            <p className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> 20+ Years
              Experience in Bengaluru
            </p>
            <p className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Shastri
              from Balanand Ashram, Deoghar
            </p>
            <p className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Clear
              Hindi Explanations & Sanskrit Mantras
            </p>
            <p className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0" /> Doorstep
              Service Across {loc.name}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}