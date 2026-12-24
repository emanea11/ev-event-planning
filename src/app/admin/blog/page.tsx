"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { uploadImage } from "@/lib/storage";
import { slugify } from "@/lib/utils";
import AdminTable from "@/components/admin/AdminTable";
import { Loader2, Plus, Pencil, Trash2 } from "lucide-react";
import type { BlogPost, BlogGalleryImage } from "@/types/database";

const emptyPost = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  cover_image_url: "",
  gallery_images: [] as BlogGalleryImage[],
  status: "draft" as const,
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<BlogPost> | null>(null);
  const [saving, setSaving] = useState(false);
  const [galleryInput, setGalleryInput] = useState("");

  const fetchPosts = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });
    setPosts((data as BlogPost[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSave = async () => {
    if (!editing?.title) return;
    setSaving(true);
    const supabase = createClient();
    const payload = {
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      excerpt: editing.excerpt ?? "",
      content: editing.content ?? "",
      cover_image_url: editing.cover_image_url || null,
      gallery_images: editing.gallery_images ?? [],
      status: editing.status ?? "draft",
      published_at:
        editing.status === "published"
          ? editing.published_at ?? new Date().toISOString()
          : null,
    };

    if (editing.id) {
      await supabase.from("blog_posts").update(payload).eq("id", editing.id);
    } else {
      await supabase.from("blog_posts").insert(payload);
    }

    setSaving(false);
    setEditing(null);
    fetchPosts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Obrisati blog?")) return;
    const supabase = createClient();
    await supabase.from("blog_posts").delete().eq("id", id);
    fetchPosts();
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const result = await uploadImage("blog-images", file);
    if (result.url) setEditing({ ...editing, cover_image_url: result.url });
  };

  const addGalleryImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const position = parseInt(galleryInput, 10) || 0;
    const result = await uploadImage("blog-images", file);
    if (result.url) {
      const images = [...(editing.gallery_images ?? [])];
      images.push({ url: result.url, position });
      setEditing({ ...editing, gallery_images: images });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-gold" size={32} />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold">Blog</h1>
        <button
          type="button"
          onClick={() => setEditing({ ...emptyPost })}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Novi članak
        </button>
      </div>

      <AdminTable<BlogPost>
        data={posts}
        keyField="id"
        columns={[
          {
            key: "cover",
            label: "Slika",
            render: (p) =>
              p.cover_image_url ? (
                <Image
                  src={p.cover_image_url}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
              ) : (
                "—"
              ),
          },
          { key: "title", label: "Naslov" },
          { key: "slug", label: "Slug" },
          { key: "status", label: "Status" },
          {
            key: "actions",
            label: "Akcije",
            render: (p) => (
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(p)} className="text-gold">
                  <Pencil size={16} />
                </button>
                <button type="button" onClick={() => handleDelete(p.id)} className="text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            ),
          },
        ]}
      />

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-xl">
            <h2 className="font-display mb-6 text-xl font-semibold">
              {editing.id ? "Izmeni blog" : "Novi blog"}
            </h2>
            <div className="space-y-4">
              <input
                className="input-field"
                placeholder="Naslov"
                value={editing.title ?? ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
              <input
                className="input-field"
                placeholder="Slug"
                value={editing.slug ?? ""}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              />
              <textarea
                className="input-field"
                rows={2}
                placeholder="Kratak opis"
                value={editing.excerpt ?? ""}
                onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              />
              <textarea
                className="input-field"
                rows={8}
                placeholder="Glavni tekst (odvojite paragrafe praznom linijom)"
                value={editing.content ?? ""}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              />
              <input
                className="input-field"
                placeholder="URL naslovne slike"
                value={editing.cover_image_url ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, cover_image_url: e.target.value })
                }
              />
              <input type="file" accept="image/*" onChange={handleCoverUpload} />
              <div className="border border-champagne p-4">
                <p className="mb-2 text-sm font-medium">Dodatne slike u tekstu</p>
                <input
                  type="number"
                  className="input-field mb-2"
                  placeholder="Pozicija paragrafa (0, 1, 2...)"
                  value={galleryInput}
                  onChange={(e) => setGalleryInput(e.target.value)}
                />
                <input type="file" accept="image/*" onChange={addGalleryImage} />
                {(editing.gallery_images ?? []).map((img, i) => (
                  <p key={i} className="mt-2 text-xs text-charcoal-light">
                    Pozicija {img.position}: {img.url.slice(0, 50)}...
                  </p>
                ))}
              </div>
              <select
                className="input-field"
                value={editing.status ?? "draft"}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    status: e.target.value as "draft" | "published",
                  })
                }
              >
                <option value="draft">Draft</option>
                <option value="published">Objavljeno</option>
              </select>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={handleSave} disabled={saving} className="btn-primary">
                {saving ? "Čuvanje..." : "Sačuvaj"}
              </button>
              <button type="button" onClick={() => setEditing(null)} className="btn-secondary">
                Otkaži
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
