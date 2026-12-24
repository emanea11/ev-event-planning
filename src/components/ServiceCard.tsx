"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types/database";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const detailHref = `/usluge/${service.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-hover group flex flex-col overflow-hidden bg-white shadow-md"
    >
      <Link href={detailHref} className="block flex-1 cursor-pointer">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={service.image_url ?? "/placeholder.jpg"}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/20" />
        </div>

        <div className="p-6 pb-4">
          <h3 className="font-display mb-3 text-xl font-semibold text-charcoal transition-colors group-hover:text-gold">
            {service.title}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-charcoal-light">
            {service.short_description}
          </p>
          <span className="inline-flex items-center gap-2 text-sm tracking-wider text-gold uppercase transition-colors group-hover:text-gold-dark">
            Pročitaj više
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>

      <div className="px-6 pb-6">
        <Link
          href="/rezervacije"
          className="btn-outline-gold relative z-10 !px-4 !py-2 text-xs"
        >
          Pošalji upit
        </Link>
      </div>
    </motion.article>
  );
}
