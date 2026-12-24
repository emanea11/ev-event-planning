import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ContactCTA from "@/components/ContactCTA";
import { getSiteContent } from "@/lib/data";
import { VALUES } from "@/types/database";

export const metadata: Metadata = {
  title: "O nama",
  description:
    "Upoznajte EV Event Planning — tim posvećen elegantnoj organizaciji događaja od 2026. godine.",
};

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            O nama
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            EV Event Planning
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <p className="text-center text-lg leading-relaxed text-charcoal-light">
            {content.about_intro ??
              "EV Event Planning je nastao 2026. godine sa idejom da svaki događaj bude pažljivo osmišljen, estetski usklađen i organizovan bez stresa za klijenta."}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="text-center">
              <SectionTitle subtitle="Misija" title="Naša misija" centered />
              <p className="text-charcoal-light">
                {content.about_mission ??
                  "Naša misija je da svaki klijent doživi organizaciju događaja bez stresa."}
              </p>
            </div>
            <div className="text-center">
              <SectionTitle subtitle="Stil" title="Naš stil organizacije" centered />
              <p className="text-charcoal-light">
                {content.about_style ??
                  "Kombinujemo eleganciju, pažnju prema detaljima i personalizovan pristup."}
              </p>
            </div>
            <div className="text-center">
              <SectionTitle subtitle="Proces" title="Kako radimo" centered />
              <p className="text-charcoal-light">
                {content.about_process ??
                  "Od prvog susreta do realizacije na dan događaja — mi vodimo ceo proces."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle subtitle="Vrednosti" title="Naše vrednosti" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="card-hover border border-champagne bg-white p-6 text-center"
              >
                <h3 className="font-display mb-2 text-lg font-semibold text-gold">
                  {value.title}
                </h3>
                <p className="text-sm text-charcoal-light">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        text={
          content.contact_cta ??
          "Spremni ste da vaš događaj pretvorimo u iskustvo koje se pamti?"
        }
      />
    </>
  );
}
