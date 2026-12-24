import Link from "next/link";

interface ContactCTAProps {
  text: string;
}

export default function ContactCTA({ text }: ContactCTAProps) {
  return (
    <section className="section-padding bg-charcoal text-white">
      <div className="container-custom text-center">
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/90">
          {text}
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/kontakt" className="btn-primary">
            Kontaktirajte nas
          </Link>
          <Link href="/rezervacije" className="btn-secondary !border-white !text-white hover:!border-gold hover:!text-gold">
            Rezerviši konsultaciju
          </Link>
        </div>
      </div>
    </section>
  );
}
