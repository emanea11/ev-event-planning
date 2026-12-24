import Link from "next/link";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import PackageCard from "@/components/PackageCard";
import BlogCard from "@/components/BlogCard";
import GalleryGrid from "@/components/GalleryGrid";
import ContactCTA from "@/components/ContactCTA";
import {
  getSiteContent,
  getServices,
  getPackages,
  getBlogPosts,
  getGallery,
} from "@/lib/data";
import { VALUES } from "@/types/database";
import { Sparkles, Heart, Shield, Star, Eye } from "lucide-react";

const valueIcons = [Sparkles, Heart, Shield, Star, Eye];

export default async function HomePage() {
  const content = await getSiteContent();
  const services = await getServices();
  const packages = await getPackages();
  const blogPosts = await getBlogPosts(3);
  const gallery = await getGallery();

  return (
    <>
      <Hero
        title={content.hero_title ?? "EV Event Planning"}
        subtitle={content.hero_subtitle ?? "Planiramo događaje koji se pamte."}
        description={
          content.hero_description ??
          "Od rođendana i venčanja do korporativnih događaja i privatnih proslava EV Event Planning kreira elegantne, organizovane i nezaboravne evente po meri klijenta."
        }
        ctaPrimary={content.hero_cta_primary ?? "Rezerviši konsultaciju"}
        ctaSecondary={content.hero_cta_secondary ?? "Pogledaj pakete"}
        imageUrl={
          content.hero_image ??
          "https://images.unsplash.com/photo-1519167758481-83f29da8c2f3?w=1920&q=80"
        }
      />

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Naše usluge"
            title="Šta nudimo"
            description="Od intimnih proslava do velikih korporativnih događaja — kreiramo iskustva po meri."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/usluge" className="btn-outline-gold">
              Sve usluge
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Zašto mi"
            title={content.why_title ?? "Zašto EV Event Planning"}
            description={
              content.why_description ??
              "Jer verujemo da svaki događaj zaslužuje pažnju, stil i besprekornu organizaciju."
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((value, i) => {
              const Icon = valueIcons[i];
              return (
                <div
                  key={value.title}
                  className="card-hover bg-white p-6 text-center shadow-sm"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-champagne">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <h3 className="font-display mb-2 text-lg font-semibold">
                    {value.title}
                  </h3>
                  <p className="text-sm text-charcoal-light">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Paketi"
            title="Izaberite svoj paket"
            description="Fleksibilni paketi prilagođeni vašim potrebama i budžetu."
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

      {/* Mini Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle
            subtitle="Galerija"
            title="Naši događaji"
            description="Pogledajte neke od naših prethodnih organizacija."
          />
          <GalleryGrid items={gallery.slice(0, 6)} showFilter={false} />
          <div className="mt-10 text-center">
            <Link href="/galerija" className="btn-outline-gold">
              Pogledaj celu galeriju
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Blog"
            title="Inspiracija i saveti"
            description="Pročitajte naše savete za planiranje savršenog događaja."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/blog" className="btn-outline-gold">
              Svi članci
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA
        text={
          content.contact_cta ??
          "Spremni ste da vaš događaj pretvorimo u iskustvo koje se pamti? Pošaljite nam upit i zajedno ćemo osmisliti proslavu po vašoj meri."
        }
      />
    </>
  );
}
