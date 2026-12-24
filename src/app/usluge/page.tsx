import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import ContactCTA from "@/components/ContactCTA";
import { getServices, getSiteContent } from "@/lib/data";

export const metadata: Metadata = {
  title: "Usluge",
  description:
    "Rođendani, venčanja, korporativni događaji i privatne proslave — EV Event Planning organizuje sve po meri.",
};

export default async function ServicesPage() {
  const services = await getServices();
  const content = await getSiteContent();

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Usluge
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            Naše usluge
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            title="Šta nudimo"
            description="Svaka usluga je prilagođena vašim željama i potrebama."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA text={content.contact_cta ?? ""} />
    </>
  );
}
