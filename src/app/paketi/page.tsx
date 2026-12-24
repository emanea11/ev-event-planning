import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import PackageCard from "@/components/PackageCard";
import ContactCTA from "@/components/ContactCTA";
import { getPackages, getSiteContent } from "@/lib/data";

export const metadata: Metadata = {
  title: "Paketi",
  description:
    "Basic, Premium, Luxury i paket po dogovoru — izaberite paket koji odgovara vašem događaju.",
};

export default async function PackagesPage() {
  const packages = await getPackages();
  const content = await getSiteContent();

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Paketi
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            Naši paketi
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            title="Izaberite paket za vas"
            description="Svaki paket je dizajniran da odgovara različitim potrebama i budžetima."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg, i) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                index={i}
                featured={pkg.slug === "premium"}
              />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA text={content.contact_cta ?? ""} />
    </>
  );
}
