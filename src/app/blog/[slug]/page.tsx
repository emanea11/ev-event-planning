import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/data";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Članak nije pronađen" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function renderContent(content: string, galleryImages: { url: string; position: number }[]) {
  const paragraphs = content.split("\n\n");
  const imagesByPosition = new Map(
    galleryImages.map((img) => [img.position, img.url])
  );

  return paragraphs.map((para, index) => (
    <div key={index}>
      {imagesByPosition.has(index) && (
        <div className="relative my-8 aspect-video overflow-hidden">
          <Image
            src={imagesByPosition.get(index)!}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>
      )}
      <p className="mb-4 leading-relaxed text-charcoal-light">{para}</p>
    </div>
  ));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  const galleryImages = Array.isArray(post.gallery_images)
    ? post.gallery_images
    : [];

  return (
    <>
      <section className="relative flex h-[50vh] min-h-[400px] items-end">
        {post.cover_image_url && (
          <Image
            src={post.cover_image_url}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
        <div className="relative z-10 container-custom px-4 pb-12 text-white md:px-8">
          <time className="text-sm tracking-wider text-gold uppercase">
            {formatDate(post.published_at)}
          </time>
          <h1 className="font-display mt-2 text-4xl font-semibold md:text-5xl">
            {post.title}
          </h1>
        </div>
      </section>

      <article className="section-padding">
        <div className="container-custom max-w-3xl">
          <p className="mb-8 text-lg text-gold">{post.excerpt}</p>
          <div className="prose prose-lg max-w-none">
            {renderContent(post.content, galleryImages)}
          </div>
          <div className="mt-12 border-t border-champagne pt-8">
            <Link href="/blog" className="btn-outline-gold">
              ← Nazad na blog
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
