import { createClient } from "@/lib/supabase/client";

export type StorageBucket = "site-images" | "blog-images" | "gallery-images";

export async function uploadImage(
  bucket: StorageBucket,
  file: File,
  path?: string
): Promise<{ url: string | null; error: string | null }> {
  const supabase = createClient();
  const fileName = path ?? `${Date.now()}-${file.name.replace(/\s/g, "-")}`;

  const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
    cacheControl: "3600",
    upsert: true,
  });

  if (error) return { url: null, error: error.message };

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(fileName);

  return { url: publicUrl, error: null };
}

export async function deleteImage(
  bucket: StorageBucket,
  url: string
): Promise<{ error: string | null }> {
  const supabase = createClient();
  const path = url.split(`/${bucket}/`)[1];
  if (!path) return { error: "Invalid URL" };
  const { error } = await supabase.storage.from(bucket).remove([path]);
  return { error: error?.message ?? null };
}
