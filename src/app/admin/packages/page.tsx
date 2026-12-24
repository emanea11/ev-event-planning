"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import AdminTable from "@/components/admin/AdminTable";
import { Loader2, Plus, Pencil, Trash2 } from "lucide-react";
import type { Package } from "@/types/database";

const emptyPackage = {
  title: "",
  slug: "",
  short_description: "",
  full_description: "",
  features: [] as string[],
  price: "",
  show_price: false,
  is_custom: false,
  is_active: true,
  sort_order: 0,
};

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Package> & { featuresText?: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchPackages = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("packages")
      .select("*")
      .order("sort_order");
    setPackages((data as Package[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleSave = async () => {
    if (!editing?.title) return;
    setSaving(true);
    const supabase = createClient();
    const features = (editing.featuresText ?? "")
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    const payload = {
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      short_description: editing.short_description ?? "",
      full_description: editing.full_description ?? "",
      features,
      price: editing.price || null,
      show_price: editing.show_price ?? false,
      is_custom: editing.is_custom ?? false,
      is_active: editing.is_active ?? true,
      sort_order: editing.sort_order ?? 0,
    };

    if (editing.id) {
      await supabase.from("packages").update(payload).eq("id", editing.id);
    } else {
      await supabase.from("packages").insert(payload);
    }

    setSaving(false);
    setEditing(null);
    fetchPackages();
  };

  const handleDelete = async (id: string, isCustom: boolean) => {
    if (isCustom) {
      alert('Paket "Po dogovoru" se ne može obrisati.');
      return;
    }
    if (!confirm("Obrisati paket?")) return;
    const supabase = createClient();
    await supabase.from("packages").delete().eq("id", id);
    fetchPackages();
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
        <h1 className="font-display text-3xl font-semibold">Paketi</h1>
        <button
          type="button"
          onClick={() => setEditing({ ...emptyPackage, featuresText: "" })}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Novi paket
        </button>
      </div>

      <AdminTable<Package>
        data={packages}
        keyField="id"
        columns={[
          { key: "title", label: "Naziv" },
          {
            key: "price",
            label: "Cena",
            render: (p) =>
              p.show_price && p.price ? p.price : p.show_price ? "—" : "Sakrivena",
          },
          {
            key: "is_custom",
            label: "Po dogovoru",
            render: (p) => (p.is_custom ? "Da" : "Ne"),
          },
          {
            key: "actions",
            label: "Akcije",
            render: (p) => (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...p,
                      featuresText: (p.features ?? []).join("\n"),
                    })
                  }
                  className="text-gold"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id, p.is_custom)}
                  className="text-red-500"
                  disabled={p.is_custom}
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
              {editing.id ? "Izmeni paket" : "Novi paket"}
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
              <textarea
                className="input-field"
                rows={5}
                placeholder="Stavke (jedna po liniji)"
                value={editing.featuresText ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, featuresText: e.target.value })
                }
              />
              <input
                className="input-field"
                placeholder="Cena"
                value={editing.price ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, price: e.target.value })
                }
              />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.show_price ?? false}
                  onChange={(e) =>
                    setEditing({ ...editing, show_price: e.target.checked })
                  }
                />
                Prikaži cenu
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={editing.is_custom ?? false}
                  onChange={(e) =>
                    setEditing({ ...editing, is_custom: e.target.checked })
                  }
                />
                Paket po dogovoru
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="btn-primary"
              >
                {saving ? "Čuvanje..." : "Sačuvaj"}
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
