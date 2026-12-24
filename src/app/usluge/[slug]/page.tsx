import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Usluga nije pronađena" };
  return {
    title: service.title,
    description: service.short_description,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="relative flex h-[50vh] min-h-[400px] items-end">
        <Image
          src={service.image_url ?? "/placeholder.jpg"}
          alt={service.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
        <div className="relative z-10 container-custom px-4 pb-12 text-white md:px-8">
          <p className="mb-2 text-sm tracking-[0.2em] text-gold uppercase">
            Usluga
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            {service.title}
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <p className="mb-4 text-lg text-gold">{service.short_description}</p>
          <div className="prose prose-lg max-w-none text-charcoal-light">
            {service.full_description.split("\n").map((para, i) => (
              <p key={i} className="mb-4 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
          {service.price && (
            <p className="font-display mt-6 text-2xl text-gold">
              Od {service.price}
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/rezervacije" className="btn-primary">
              Pošalji upit
            </Link>
            <Link href="/usluge" className="btn-secondary">
              Sve usluge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
