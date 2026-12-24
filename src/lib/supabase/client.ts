import { createBrowserClient } from "@supabase/ssr";
import { isSupabaseConfigured } from "@/lib/defaults";

export function createClient() {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase nije konfigurisan. Dodajte NEXT_PUBLIC_SUPABASE_URL i NEXT_PUBLIC_SUPABASE_ANON_KEY u .env.local"
    );
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
