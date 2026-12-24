"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Save } from "lucide-react";
import type { SiteContent } from "@/types/database";

const CONTENT_LABELS: Record<string, string> = {
  hero_title: "Hero naslov",
  hero_subtitle: "Hero podnaslov",
  hero_description: "Hero opis",
  hero_cta_primary: "Hero CTA primarno",
  hero_cta_secondary: "Hero CTA sekundarno",
  hero_image: "Hero slika URL",
  about_intro: "O nama uvod",
  about_mission: "Misija",
  about_style: "Stil organizacije",
  about_process: "Kako radimo",
  why_title: "Zašto nas - naslov",
  why_description: "Zašto nas - opis",
  contact_cta: "Kontakt CTA tekst",
  footer_description: "Footer opis",
  instagram_url: "Instagram URL",
  phone: "Telefon",
};

export default function AdminContentPage() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      const supabase = createClient();
      const { data } = await supabase.from("site_content").select("*");
      const map: Record<string, string> = {};
      (data as SiteContent[] | null)?.forEach((item) => {
        map[item.key] = item.value;
      });
      setContent(map);
      setLoading(false);
    };
    fetchContent();
  }, []);

  const handleSave = async (key: string) => {
    setSaving(key);
    setMessage(null);
    const supabase = createClient();
    const { error } = await supabase
      .from("site_content")
      .upsert({ key, value: content[key] ?? "" }, { onConflict: "key" });

    setSaving(null);
    setMessage(error ? "Greška pri čuvanju." : `Sačuvano: ${CONTENT_LABELS[key] ?? key}`);
    setTimeout(() => setMessage(null), 3000);
  };

  const handleAdd = async () => {
    const key = prompt("Unesite ključ (npr. nova_sekcija):");
    if (!key) return;
    setContent({ ...content, [key]: "" });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-gold" size={32} />
      </div>
    );
  }

  const keys = Object.keys(CONTENT_LABELS);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold">Tekstovi sajta</h1>
        <button type="button" onClick={handleAdd} className="btn-outline-gold">
          + Novi ključ
        </button>
      </div>

      {message && (
        <div className="mb-6 border border-gold/30 bg-champagne/50 px-4 py-3 text-sm">
          {message}
        </div>
      )}

      <div className="space-y-6">
        {keys.map((key) => (
          <div key={key} className="rounded border border-champagne bg-white p-6 shadow-sm">
            <label className="mb-2 block text-sm font-medium tracking-wider text-gold uppercase">
              {CONTENT_LABELS[key]}
            </label>
            {key.includes("description") || key.includes("intro") || key.includes("mission") ? (
              <textarea
                rows={3}
                className="input-field mb-3"
                value={content[key] ?? ""}
                onChange={(e) =>
                  setContent({ ...content, [key]: e.target.value })
                }
              />
            ) : (
              <input
                type="text"
                className="input-field mb-3"
                value={content[key] ?? ""}
                onChange={(e) =>
                  setContent({ ...content, [key]: e.target.value })
                }
              />
            )}
            <button
              type="button"
              onClick={() => handleSave(key)}
              disabled={saving === key}
              className="btn-primary flex items-center gap-2 !px-4 !py-2 text-xs"
            >
              {saving === key ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Sačuvaj
            </button>
          </div>
        ))}

        {Object.keys(content)
          .filter((k) => !keys.includes(k))
          .map((key) => (
            <div key={key} className="rounded border border-champagne bg-white p-6 shadow-sm">
              <label className="mb-2 block text-sm font-medium text-charcoal">
                {key}
              </label>
              <textarea
                rows={2}
                className="input-field mb-3"
                value={content[key] ?? ""}
                onChange={(e) =>
                  setContent({ ...content, [key]: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => handleSave(key)}
                className="btn-primary !px-4 !py-2 text-xs"
              >
                Sačuvaj
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
