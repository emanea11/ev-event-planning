import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getPackageBySlug } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Paket nije pronađen" };
  return {
    title: pkg.title,
    description: pkg.short_description,
  };
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) notFound();

  const features = Array.isArray(pkg.features) ? pkg.features : [];

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Paket
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            {pkg.title}
          </h1>
          {pkg.show_price && pkg.price && (
            <p className="font-display mt-4 text-3xl text-gold">{pkg.price}</p>
          )}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <p className="mb-4 text-lg text-gold">{pkg.short_description}</p>
          <div className="mb-8 text-charcoal-light leading-relaxed">
            {pkg.full_description.split("\n").map((para, i) => (
              <p key={i} className="mb-4">
                {para}
              </p>
            ))}
          </div>

          <h2 className="font-display mb-6 text-2xl font-semibold">
            Šta paket uključuje
          </h2>
          <ul className="mb-10 space-y-4">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check size={20} className="mt-0.5 shrink-0 text-gold" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {pkg.is_custom && (
            <div className="mb-10 border border-gold bg-champagne/30 p-6 text-center">
              <p className="text-charcoal-light">
                Niste sigurni koji paket je za vas? Kreiraćemo ponudu po meri
                vašeg događaja.
              </p>
            </div>
          )}

          <div className="flex flex-wrap gap-4">
            <Link href="/rezervacije" className="btn-primary">
              Rezerviši paket
            </Link>
            <Link href="/kontakt" className="btn-secondary">
              Pošalji upit
            </Link>
            <Link href="/paketi" className="btn-outline-gold">
              Svi paketi
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
