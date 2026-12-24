import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import GalleryGrid from "@/components/GalleryGrid";
import { getGallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Galerija",
  description:
    "Pogledajte fotografije naših rođendana, venčanja, korporativnih događaja i privatnih proslava.",
};

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Galerija
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            Naši događaji
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            title="Fotografije događaja"
            description="Inspiracija iz naših prethodnih organizacija."
          />
          {items.length > 0 ? (
            <GalleryGrid items={items} />
          ) : (
            <p className="text-center text-charcoal-light">
              Galerija je trenutno prazna.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
