import type { Metadata } from "next";
import { Inter } from "next/font/google";
import GoogleTag from "../components/GoogleTag";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const SITE_URL = "https://devimahindipanditpuja.com";
const EMBLEM_PATH = "/logo-emblem/devi-ma-emblem.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Devi Ma Hindi Pandit Puja | Hindi Pandit in Bengaluru",
    template: "%s | Devi Ma Hindi Pandit Puja",
  },
  description:
    "North Indian Hindi Pandit Pradeep Shastri in Bengaluru (20+ years experience, Balanand Ashram Deoghar) for Griha Pravesh, Satyanarayan Puja, Rudrabhishek, Vivah Sanskar, and Vedic rituals.",
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Devi Ma Hindi Pandit Puja",
    title: "Devi Ma Hindi Pandit Puja | Hindi Pandit in Bengaluru",
    description:
      "Vedic rituals and pujas across Bengaluru by Pandit Pradeep Shastri. Call or WhatsApp +91 9187582633.",
    images: [
      {
        url: EMBLEM_PATH,
        width: 800,
        height: 800,
        alt: "Devi Ma Hindi Pandit Puja Emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devi Ma Hindi Pandit Puja | Hindi Pandit in Bengaluru",
    description:
      "Book Pandit Pradeep Shastri for Vedic pujas in Bengaluru. Call +91 9187582633.",
    images: [EMBLEM_PATH],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Devi Ma Hindi Pandit Puja",
  url: SITE_URL,
  telephone: "+919187582633",
  email: "devimahindipanditpuja@gmail.com",
  image: `${SITE_URL}${EMBLEM_PATH}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: [
    "Whitefield",
    "Marathahalli",
    "HSR Layout",
    "Electronic City",
    "JP Nagar",
    "Indiranagar",
    "Koramangala",
    "BTM Layout",
    "Bannerghatta",
    "Bellandur",
    "Sarjapur",
    "Yelahanka",
    "Hebbal",
    "MG Road",
    "Bengaluru",
  ].map((name) => ({ "@type": "City", name })),
  founder: {
    "@type": "Person",
    name: "Pandit Pradeep Shastri",
    alumniOf: {
      "@type": "Organization",
      name: "Balanand Ashram, Deoghar",
    },
  },
  sameAs: [
    "https://www.instagram.com/devimahindipanditpuja/",
    "https://www.facebook.com/profile.php?id=61596700957339",
    "https://www.youtube.com/channel/UCrB6CsekDUoVCNX1OlAgkMw",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body className={`${inter.className} bg-[#1a0800] text-amber-50 antialiased`}>
        <GoogleTag />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}