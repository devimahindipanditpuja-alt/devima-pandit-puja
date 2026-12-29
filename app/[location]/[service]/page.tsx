import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { bengaluruLocations } from "../../../data/locations";
import { pujaServices } from "../../../data/pujas";

const SITE_URL = "https://devimahindipanditpuja.com";
const PHONE = "+919187582633";

type Props = {
  params: Promise<{ location: string; service: string }>;
};

function waUrl(message: string) {
  return `https://wa.me/919187582633?text=${encodeURIComponent(message)}`;
}

export async function generateStaticParams() {
  return bengaluruLocations.flatMap((loc) =>
    pujaServices.map((puja) => ({
      location: loc.slug,
      service: puja.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location, service } = await params;
  const loc = bengaluruLocations.find((l) => l.slug === location);
  const puja = pujaServices.find((p) => p.slug === service);

  if (!loc || !puja) return {};

  const title = `${puja.title} Pandit in ${loc.name}, Bengaluru | Pandit Pradeep Shastri`;
  const description = `Book North Indian Hindi Pandit Pradeep Shastri for ${puja.title} in ${loc.name}, Bengaluru. Includes Vedic vidhi, samagri guidance, and muhurat consultation.`;
  const canonical = `${SITE_URL}/${loc.slug}/${puja.slug}`;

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

export default async function LocationServicePage({ params }: Props) {
  const { location, service } = await params;
  const loc = bengaluruLocations.find((l) => l.slug === location);
  const puja = pujaServices.find((p) => p.slug === service);

  if (!loc || !puja) {
    notFound();
  }

  const bookingLink = waUrl(
    `Namaste Pandit Pradeep Shastri Ji, I want to book "${puja.title}" in ${loc.name}, Bengaluru. Please share available muhurat and details.`
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0800] via-[#240c02] to-[#140600] text-amber-50 font-sans">
      <header className="bg-[#2b0f04]/95 border-b border-orange-500/30 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center text-sm">
          <Link
            href={`/${loc.slug}`}
            className="flex items-center text-amber-300 hover:text-white font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> All Pujas in {loc.name}
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="bg-amber-500 text-black font-bold px-3.5 py-1.5 rounded-full text-xs sm:text-sm flex items-center"
            >
              <Phone className="w-3.5 h-3.5 mr-1" /> 9187582633
            </a>
            <a
              href={bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 text-white font-bold px-3.5 py-1.5 rounded-full text-xs sm:text-sm flex items-center"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-[#2b0f04]/95 border border-orange-500/40 rounded-3xl overflow-hidden shadow-2xl mb-12">
          <div className="grid md:grid-cols-2">
            <div className="h-72 md:h-auto bg-[#1a0800] relative">
              <img
                src={puja.image}
                alt={`${puja.title} Pandit in ${loc.name}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center bg-orange-500/20 text-orange-300 border border-orange-400/40 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-orange-400" /> {loc.name},
                  Bengaluru
                </span>
                <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                  {puja.title} Pandit in{" "}
                  <span className="text-amber-400">{loc.name}</span>
                </h1>
                <p className="text-amber-100/90 text-sm md:text-base leading-relaxed mb-6">
                  {puja.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-orange-500/25">
                <a
                  href={bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg transition text-sm md:text-base"
                >
                  <MessageCircle className="w-5 h-5 mr-2" /> Book {puja.title} via WhatsApp
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="w-full flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-90 text-black font-extrabold py-3.5 px-6 rounded-xl shadow-lg transition text-sm md:text-base"
                >
                  <Phone className="w-5 h-5 mr-2" /> Call Pandit Ji: +91 9187582633
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#2b0f04]/85 border border-orange-500/30 rounded-3xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">
            About Pandit Pradeep Shastri — {loc.name}
          </h2>
          <p className="text-amber-100/90 text-sm md:text-base leading-relaxed mb-6">
            With over 20 years of Vedic experience and Shastri training from Balanand
            Ashram, Deoghar, Pandit Pradeep Shastri conducts{" "}
            <strong>{puja.title}</strong> in <strong>{loc.name}</strong> following
            traditional scriptural vidhi.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-amber-100">
            <div className="flex items-center bg-[#1a0800]/70 p-3.5 rounded-xl border border-orange-500/25">
              <Award className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
              <span>Shastri, Balanand Ashram, Deoghar</span>
            </div>
            <div className="flex items-center bg-[#1a0800]/70 p-3.5 rounded-xl border border-orange-500/25">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-3 shrink-0" />
              <span>Samagri List Provided</span>
            </div>
            <div className="flex items-center bg-[#1a0800]/70 p-3.5 rounded-xl border border-orange-500/25">
              <Calendar className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
              <span>Shubh Muhurat Guidance</span>
            </div>
            <div className="flex items-center bg-[#1a0800]/70 p-3.5 rounded-xl border border-orange-500/25">
              <MapPin className="w-5 h-5 text-orange-400 mr-3 shrink-0" />
              <span>Home & Office Visits in {loc.name}</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-lg font-bold text-amber-300 mb-4">
            Also Book {puja.title} in Other Bengaluru Areas
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {bengaluruLocations.map((otherLoc) => (
              <Link
                key={otherLoc.slug}
                href={`/${otherLoc.slug}/${puja.slug}`}
                className="bg-[#2b0f04] hover:bg-orange-900/60 border border-orange-500/30 text-amber-100 text-xs px-3 py-1.5 rounded-lg transition"
              >
                {puja.title} in {otherLoc.name}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}