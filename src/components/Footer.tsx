import Link from "next/link";
import { Phone } from "lucide-react";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { getSiteContent } from "@/lib/data";
import FooterGate from "@/components/FooterGate";

const footerLinks = [
  { href: "/", label: "Početna" },
  { href: "/o-nama", label: "O nama" },
  { href: "/usluge", label: "Usluge" },
  { href: "/paketi", label: "Paketi" },
  { href: "/galerija", label: "Galerija" },
  { href: "/blog", label: "Blog" },
  { href: "/rezervacije", label: "Rezervacije" },
  { href: "/kontakt", label: "Kontakt" },
];

export default async function Footer() {
  const content = await getSiteContent();
  const phone = content.phone ?? "0695568374";
  const instagram = content.instagram_url ?? "https://instagram.com/ev_eventplanning";
  const description =
    content.footer_description ??
    "EV Event Planning — elegantna organizacija događaja po meri klijenta od 2026. godine.";

  return (
    <FooterGate>
    <footer className="bg-charcoal text-white">
      <div className="section-padding container-custom">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <h3 className="font-display mb-4 text-2xl font-semibold">
              EV <span className="text-gold">Event</span> Planning
            </h3>
            <p className="text-sm leading-relaxed text-white/70">{description}</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-medium tracking-wider text-gold uppercase">
              Navigacija
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-medium tracking-wider text-gold uppercase">
              Kontakt
            </h4>
            <a
              href={`tel:${phone}`}
              className="mb-3 flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold"
            >
              <Phone size={16} />
              {phone}
            </a>
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold"
            >
              <InstagramIcon size={16} />
              Instagram
            </a>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-medium tracking-wider text-gold uppercase">
              Rezervacije
            </h4>
            <p className="mb-4 text-sm text-white/70">
              Spremni za vaš savršen događaj? Zakažite konsultaciju danas.
            </p>
            <Link href="/rezervacije" className="btn-outline-gold !text-gold hover:!text-white">
              Rezerviši konsultaciju
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          © 2026 EV Event Planning. All rights reserved.
        </div>
      </div>
    </footer>
    </FooterGate>
  );
}
