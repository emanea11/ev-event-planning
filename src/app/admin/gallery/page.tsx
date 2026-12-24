"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { uploadImage } from "@/lib/storage";
import AdminTable from "@/components/admin/AdminTable";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { GalleryItem, GalleryCategory } from "@/types/database";
import { GALLERY_CATEGORIES } from "@/types/database";

const emptyItem = {
  title: "",
  image_url: "",
  category: "rodjendani" as GalleryCategory,
  sort_order: 0,
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<typeof emptyItem | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchItems = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("gallery")
      .select("*")
      .order("sort_order");
    setItems((data as GalleryItem[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSave = async () => {
    if (!editing?.image_url) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("gallery").insert(editing);
    setSaving(false);
    setEditing(null);
    fetchItems();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Obrisati sliku?")) return;
    const supabase = createClient();
    await supabase.from("gallery").delete().eq("id", id);
    fetchItems();
  };

  const updateSortOrder = async (id: string, sort_order: number) => {
    const supabase = createClient();
    await supabase.from("gallery").update({ sort_order }).eq("id", id);
    fetchItems();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const result = await uploadImage("gallery-images", file);
    if (result.url) setEditing({ ...editing, image_url: result.url });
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
        <h1 className="font-display text-3xl font-semibold">Galerija</h1>
        <button
          type="button"
          onClick={() => setEditing({ ...emptyItem })}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Nova slika
        </button>
      </div>

      <AdminTable<GalleryItem>
        data={items}
        keyField="id"
        columns={[
          {
            key: "image",
            label: "Slika",
            render: (item) => (
              <Image
                src={item.image_url}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 object-cover"
              />
            ),
          },
          { key: "title", label: "Naziv" },
          {
            key: "category",
            label: "Kategorija",
            render: (item) => GALLERY_CATEGORIES[item.category],
          },
          {
            key: "sort_order",
            label: "Redosled",
            render: (item) => (
              <input
                type="number"
                className="input-field w-20 !py-1"
                value={item.sort_order}
                onChange={(e) =>
                  updateSortOrder(item.id, parseInt(e.target.value, 10) || 0)
                }
              />
            ),
          },
          {
            key: "actions",
            label: "",
            render: (item) => (
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-red-500"
              >
                <Trash2 size={16} />
              </button>
            ),
          },
        ]}
      />

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md bg-white p-6 shadow-xl">
            <h2 className="font-display mb-6 text-xl font-semibold">Nova slika</h2>
            <div className="space-y-4">
              <input
                className="input-field"
                placeholder="Naziv slike"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
              <select
                className="input-field"
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as GalleryCategory,
                  })
                }
              >
                {Object.entries(GALLERY_CATEGORIES).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              <input
                type="number"
                className="input-field"
                placeholder="Redosled"
                value={editing.sort_order}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    sort_order: parseInt(e.target.value, 10) || 0,
                  })
                }
              />
              <input
                className="input-field"
                placeholder="URL slike"
                value={editing.image_url}
                onChange={(e) =>
                  setEditing({ ...editing, image_url: e.target.value })
                }
              />
              <input type="file" accept="image/*" onChange={handleImageUpload} />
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
