"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { uploadImage, type StorageBucket } from "@/lib/storage";
import { Loader2, Upload } from "lucide-react";

const BUCKETS: { id: StorageBucket; label: string }[] = [
  { id: "site-images", label: "Slike sajta (hero, usluge)" },
  { id: "blog-images", label: "Blog slike" },
  { id: "gallery-images", label: "Galerija" },
];

export default function AdminImagesPage() {
  const [bucket, setBucket] = useState<StorageBucket>("site-images");
  const [uploading, setUploading] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [heroUrl, setHeroUrl] = useState("");

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    const result = await uploadImage(bucket, file);
    setUploading(false);

    if (result.error) {
      setError(result.error);
      return;
    }
    setUrl(result.url);
  };

  const saveHeroImage = async () => {
    if (!heroUrl) return;
    const supabase = createClient();
    await supabase
      .from("site_content")
      .upsert({ key: "hero_image", value: heroUrl }, { onConflict: "key" });
    alert("Hero slika sačuvana!");
  };

  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-semibold">
        Upravljanje slikama
      </h1>

      <div className="mb-10 rounded border border-champagne bg-white p-6 shadow-sm">
        <h2 className="font-display mb-4 text-xl font-semibold">
          Promeni hero sliku
        </h2>
        <p className="mb-4 text-sm text-charcoal-light">
          Uploadujte sliku ili unesite URL i sačuvajte.
        </p>
        <div className="mb-4 flex flex-wrap gap-4">
          <input
            type="text"
            className="input-field flex-1"
            placeholder="URL hero slike"
            value={heroUrl}
            onChange={(e) => setHeroUrl(e.target.value)}
          />
          <button type="button" onClick={saveHeroImage} className="btn-primary">
            Sačuvaj hero
          </button>
        </div>
      </div>

      <div className="rounded border border-champagne bg-white p-6 shadow-sm">
        <h2 className="font-display mb-4 text-xl font-semibold">
          Upload slike
        </h2>

        <div className="mb-4">
          <label className="mb-2 block text-sm tracking-wider uppercase">
            Bucket
          </label>
          <select
            className="input-field max-w-xs"
            value={bucket}
            onChange={(e) => setBucket(e.target.value as StorageBucket)}
          >
            {BUCKETS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <label className="btn-outline-gold inline-flex cursor-pointer items-center gap-2">
          {uploading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Upload size={18} />
          )}
          Izaberi sliku
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>

        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}

        {url && (
          <div className="mt-6">
            <p className="mb-2 text-sm text-charcoal-light">URL slike:</p>
            <input
              type="text"
              readOnly
              className="input-field"
              value={url}
              onClick={(e) => (e.target as HTMLInputElement).select()}
            />
          </div>
        )}
      </div>
    </div>
  );
}
