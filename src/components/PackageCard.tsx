"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import type { Package } from "@/types/database";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  pkg: Package;
  index?: number;
  featured?: boolean;
}

export default function PackageCard({ pkg, index = 0, featured }: PackageCardProps) {
  const features = Array.isArray(pkg.features) ? pkg.features : [];
  const detailHref = `/paketi/${pkg.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "card-hover group relative flex flex-col bg-white shadow-md",
        featured && "border-2 border-gold",
        pkg.is_custom && "bg-champagne/30"
      )}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 bg-gold px-4 py-1 text-xs tracking-wider text-white uppercase">
          Preporučeno
        </span>
      )}

      <Link href={detailHref} className="block flex-1 cursor-pointer p-8 pb-4">
        <h3 className="font-display mb-2 text-2xl font-semibold text-charcoal transition-colors group-hover:text-gold">
          {pkg.title}
        </h3>

        {pkg.show_price && pkg.price && (
          <p className="font-display mb-4 text-3xl text-gold">{pkg.price}</p>
        )}

        <p className="mb-6 text-sm leading-relaxed text-charcoal-light">
          {pkg.short_description}
        </p>

        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-charcoal">
              <Check size={16} className="mt-0.5 shrink-0 text-gold" />
              {feature}
            </li>
          ))}
        </ul>
      </Link>

      <div className="flex flex-col gap-3 px-8 pb-8">
        <Link href="/rezervacije" className="btn-primary relative z-10 text-center">
          Rezerviši paket
        </Link>
        <Link href="/rezervacije" className="btn-secondary relative z-10 text-center">
          Pošalji upit
        </Link>
        <Link
          href={detailHref}
          className="mt-2 inline-flex items-center justify-center gap-2 text-sm tracking-wider text-gold uppercase transition-colors hover:text-gold-dark"
        >
          Pročitaj još
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </motion.article>
  );
}
