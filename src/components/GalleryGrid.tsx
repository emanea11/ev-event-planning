"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { GalleryItem } from "@/types/database";
import { GALLERY_CATEGORIES } from "@/types/database";

interface GalleryGridProps {
  items: GalleryItem[];
  showFilter?: boolean;
}

export default function GalleryGrid({ items, showFilter = true }: GalleryGridProps) {
  const [filter, setFilter] = useState<string>("sve");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    filter === "sve" ? items : items.filter((item) => item.category === filter);

  const categories = [
    { key: "sve", label: "Sve" },
    ...Object.entries(GALLERY_CATEGORIES).map(([key, label]) => ({
      key,
      label,
    })),
  ];

  return (
    <>
      {showFilter && (
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setFilter(cat.key)}
              className={`px-5 py-2 text-xs tracking-wider uppercase transition-all duration-300 ${
                filter === cat.key
                  ? "bg-gold text-white"
                  : "border border-champagne-dark bg-white text-charcoal hover:border-gold hover:text-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={() => setLightbox(item)}
            className="group relative aspect-square cursor-pointer overflow-hidden"
          >
            <Image
              src={item.image_url}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p className="p-4 text-sm text-white">{item.title}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-white transition-colors hover:text-gold"
              aria-label="Zatvori"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.image_url}
                alt={lightbox.title}
                width={1200}
                height={800}
                className="max-h-[85vh] w-auto object-contain"
              />
              {lightbox.title && (
                <p className="mt-4 text-center text-white">{lightbox.title}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
