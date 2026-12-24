"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  centered = true,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={centered ? "mb-12 text-center" : "mb-12"}
    >
      {subtitle && (
        <p className="mb-2 text-sm tracking-[0.2em] text-gold uppercase">
          {subtitle}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-charcoal-light">
          {description}
        </p>
      )}
      <div className={`mt-6 h-px w-16 bg-gold ${centered ? "mx-auto" : ""}`} />
    </motion.div>
  );
}
