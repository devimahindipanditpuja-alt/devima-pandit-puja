import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pujaServices } from "../../../data/pujas";
import ServiceBookingPage from "../../../components/ServiceBookingPage";

function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return pujaServices.map((puja) => ({ slug: toSlug(puja.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const puja = pujaServices.find((p) => toSlug(p.title) === slug);
  if (!puja) return { title: "Puja Not Found" };

  return {
    title: `${puja.title} in Bengaluru | Devi Ma Hindi Pandit Puja`,
    description: puja.description,
    alternates: {
      canonical: `https://devimahindipanditpuja.com/puja/${slug}`,
    },
  };
}

export default async function PujaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const puja = pujaServices.find((p) => toSlug(p.title) === slug);
  if (!puja) notFound();

  return <ServiceBookingPage puja={puja} />;
}
