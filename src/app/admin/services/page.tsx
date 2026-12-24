"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { uploadImage } from "@/lib/storage";
import { slugify } from "@/lib/utils";
import AdminTable from "@/components/admin/AdminTable";
import { Loader2, Plus, Pencil, Trash2 } from "lucide-react";
import type { Service } from "@/types/database";

const emptyService = {
  title: "",
  slug: "",
  short_description: "",
  full_description: "",
  image_url: "",
  price: "",
  is_active: true,
  sort_order: 0,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchServices = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("services")
      .select("*")
      .order("sort_order");
    setServices((data as Service[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSave = async () => {
    if (!editing?.title) return;
    setSaving(true);
    const supabase = createClient();
    const payload = {
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      short_description: editing.short_description ?? "",
      full_description: editing.full_description ?? "",
      image_url: editing.image_url || null,
      price: editing.price || null,
      is_active: editing.is_active ?? true,
      sort_order: editing.sort_order ?? 0,
    };

    if (editing.id) {
      await supabase.from("services").update(payload).eq("id", editing.id);
    } else {
      await supabase.from("services").insert(payload);
    }

    setSaving(false);
    setEditing(null);
    fetchServices();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Obrisati uslugu?")) return;
    const supabase = createClient();
    await supabase.from("services").delete().eq("id", id);
    fetchServices();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    const result = await uploadImage("site-images", file);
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
        <h1 className="font-display text-3xl font-semibold">Usluge</h1>
        <button
          type="button"
          onClick={() => setEditing({ ...emptyService })}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Nova usluga
        </button>
      </div>

      <AdminTable<Service>
        data={services}
        keyField="id"
        columns={[
          {
            key: "image",
            label: "Slika",
            render: (s) =>
              s.image_url ? (
                <Image
                  src={s.image_url}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
              ) : (
                "—"
              ),
          },
          { key: "title", label: "Naziv" },
          { key: "slug", label: "Slug" },
          {
            key: "is_active",
            label: "Aktivna",
            render: (s) => (s.is_active ? "Da" : "Ne"),
          },
          {
            key: "actions",
            label: "Akcije",
            render: (s) => (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(s)}
                  className="text-gold hover:text-gold-dark"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(s.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ),
          },
        ]}
      />

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto bg-white p-6 shadow-xl">
            <h2 className="font-display mb-6 text-xl font-semibold">
              {editing.id ? "Izmeni uslugu" : "Nova usluga"}
            </h2>
            <div className="space-y-4">
              <input
                className="input-field"
                placeholder="Naziv"
                value={editing.title ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
              />
              <input
                className="input-field"
                placeholder="Slug"
                value={editing.slug ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, slug: e.target.value })
                }
              />
              <textarea
                className="input-field"
                rows={2}
                placeholder="Kratak opis"
                value={editing.short_description ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, short_description: e.target.value })
                }
              />
              <textarea
                className="input-field"
                rows={4}
                placeholder="Detaljan opis"
                value={editing.full_description ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, full_description: e.target.value })
                }
              />
              <input
                className="input-field"
                placeholder="Cena (opciono)"
                value={editing.price ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, price: e.target.value })
                }
              />
              <input
                className="input-field"
                placeholder="URL slike"
                value={editing.image_url ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, image_url: e.target.value })
                }
              />
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.is_active ?? true}
                  onChange={(e) =>
                    setEditing({ ...editing, is_active: e.target.checked })
                  }
                />
                Aktivna
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="btn-primary flex items-center gap-2"
              >
                {saving && <Loader2 size={16} className="animate-spin" />}
                Sačuvaj
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-secondary"
              >
                Otkaži
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
