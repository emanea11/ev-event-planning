import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";
import ContactForm from "@/components/ContactForm";
import { getSiteContent } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktirajte EV Event Planning — telefon 0695568374. Pošaljite upit za organizaciju vašeg događaja.",
};

export default async function ContactPage() {
  const content = await getSiteContent();
  const phone = content.phone ?? "0695568374";
  const instagram =
    content.instagram_url ?? "https://instagram.com/ev_eventplanning";
  const ctaText =
    content.contact_cta ??
    "Spremni ste da vaš događaj pretvorimo u iskustvo koje se pamti? Pošaljite nam upit i zajedno ćemo osmisliti proslavu po vašoj meri.";

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Kontakt
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            Javite nam se
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-charcoal-light">
            {ctaText}
          </p>

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display mb-6 text-2xl font-semibold">
                Kontakt informacije
              </h2>
              <div className="space-y-6">
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-4 text-charcoal transition-colors hover:text-gold"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-champagne">
                    <Phone size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-sm tracking-wider text-charcoal-light uppercase">
                      Telefon
                    </p>
                    <p className="text-lg font-medium">{phone}</p>
                  </div>
                </a>
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-charcoal transition-colors hover:text-gold"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-champagne">
                    <InstagramIcon size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-sm tracking-wider text-charcoal-light uppercase">
                      Instagram
                    </p>
                    <p className="text-lg font-medium">@ev_eventplanning</p>
                  </div>
                </a>
              </div>

              <div className="mt-10 border border-gold bg-champagne/30 p-6">
                <p className="mb-4 text-charcoal-light">
                  Želite da odmah rezervišete termin? Popunite formu za
                  rezervaciju.
                </p>
                <Link href="/rezervacije" className="btn-primary">
                  Rezerviši konsultaciju
                </Link>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <a
        href={`tel:${phone}`}
        className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-lg transition-transform hover:scale-110 md:hidden"
        aria-label="Pozovite nas"
      >
        <Phone size={24} />
      </a>
    </>
  );
}
