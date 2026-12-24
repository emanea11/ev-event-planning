"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/types/database";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  const detailHref = `/blog/${post.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-hover group overflow-hidden bg-white shadow-md"
    >
      <Link href={detailHref} className="block cursor-pointer">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.cover_image_url ?? "/placeholder.jpg"}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/20" />
        </div>

        <div className="p-6">
          <time className="text-xs tracking-wider text-gold uppercase">
            {formatDate(post.published_at)}
          </time>
          <h3 className="font-display mt-2 mb-3 text-xl font-semibold text-charcoal transition-colors group-hover:text-gold">
            {post.title}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-charcoal-light line-clamp-3">
            {post.excerpt}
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
    </motion.article>
  );
}
