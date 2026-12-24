import { createClient } from "@/lib/supabase/server";
import {
  DEFAULT_SITE_CONTENT,
  DEFAULT_SERVICES,
  DEFAULT_PACKAGES,
  DEFAULT_BLOG,
  DEFAULT_GALLERY,
} from "@/lib/defaults";
import type {
  BlogPost,
  GalleryItem,
  Package,
  Service,
  SiteContent,
} from "@/types/database";

export async function getSiteContent(): Promise<Record<string, string>> {
  const supabase = await createClient();
  if (!supabase) return DEFAULT_SITE_CONTENT;

  const { data } = await supabase.from("site_content").select("key, value");
  if (!data?.length) return DEFAULT_SITE_CONTENT;

  const map: Record<string, string> = { ...DEFAULT_SITE_CONTENT };
  (data as SiteContent[]).forEach((item) => {
    map[item.key] = item.value;
  });
  return map;
}

export async function getServices(): Promise<Service[]> {
  const supabase = await createClient();
  if (!supabase) return DEFAULT_SERVICES;

  const { data } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  return (data as Service[])?.length ? (data as Service[]) : DEFAULT_SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const supabase = await createClient();
  if (!supabase) {
    return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from("services")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();
  return (data as Service) ?? null;
}

export async function getPackages(): Promise<Package[]> {
  const supabase = await createClient();
  if (!supabase) return DEFAULT_PACKAGES;

  const { data } = await supabase
    .from("packages")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  return (data as Package[])?.length ? (data as Package[]) : DEFAULT_PACKAGES;
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  const supabase = await createClient();
  if (!supabase) {
    return DEFAULT_PACKAGES.find((p) => p.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from("packages")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();
  return (data as Package) ?? null;
}

export async function getBlogPosts(limit?: number): Promise<BlogPost[]> {
  const supabase = await createClient();
  if (!supabase) {
    return limit ? DEFAULT_BLOG.slice(0, limit) : DEFAULT_BLOG;
  }

  let query = supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data } = await query;
  return (data as BlogPost[])?.length ? (data as BlogPost[]) : DEFAULT_BLOG;
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = await createClient();
  if (!supabase) {
    return DEFAULT_BLOG.find((p) => p.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  return (data as BlogPost) ?? null;
}

export async function getGallery(category?: string): Promise<GalleryItem[]> {
  const supabase = await createClient();
  if (!supabase) {
    if (category && category !== "sve") {
      return DEFAULT_GALLERY.filter((g) => g.category === category);
    }
    return DEFAULT_GALLERY;
  }

  let query = supabase.from("gallery").select("*").order("sort_order");
  if (category && category !== "sve") {
    query = query.eq("category", category);
  }
  const { data } = await query;
  return (data as GalleryItem[])?.length ? (data as GalleryItem[]) : DEFAULT_GALLERY;
}
