import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";
import { getBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Saveti i inspiracija za planiranje rođendana, venčanja i korporativnih događaja.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Blog
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            Inspiracija i saveti
          </h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="Najnoviji članci" />
          {posts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-charcoal-light">
              Trenutno nema objavljenih članaka.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
