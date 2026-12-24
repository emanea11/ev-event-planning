export type ReservationStatus =
  | "Novo"
  | "Kontaktirano"
  | "Potvrđeno"
  | "Odbijeno"
  | "Završeno";

export type ContactStatus = "Novo" | "Pročitano" | "Odgovoreno";

export type BlogStatus = "draft" | "published";

export type GalleryCategory =
  | "rodjendani"
  | "vencanja"
  | "korporativni"
  | "privatne";

export interface SiteContent {
  id: string;
  key: string;
  value: string;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  image_url: string | null;
  price: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Package {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  features: string[];
  price: string | null;
  show_price: boolean;
  is_custom: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Reservation {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  event_date: string | null;
  event_type: string;
  selected_package: string;
  guest_count: number | null;
  note: string | null;
  status: ReservationStatus;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  message: string;
  status: ContactStatus;
  created_at: string;
}

export interface BlogGalleryImage {
  url: string;
  position: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  gallery_images: BlogGalleryImage[];
  status: BlogStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image_url: string;
  category: GalleryCategory;
  sort_order: number;
  created_at: string;
}

export const GALLERY_CATEGORIES: Record<GalleryCategory, string> = {
  rodjendani: "Rođendani",
  vencanja: "Venčanja",
  korporativni: "Korporativni događaji",
  privatne: "Privatne proslave",
};

export const EVENT_TYPES = [
  "Rođendan",
  "Venčanje",
  "Korporativni događaj",
  "Privatna proslava",
  "Paket po dogovoru",
] as const;

export const VALUES = [
  { title: "Kreativnost", description: "Svaki događaj je jedinstvena kreativna priča." },
  { title: "Pouzdanost", description: "Možete nam verovati — isporučujemo ono što obećamo." },
  { title: "Organizacija", description: "Besprekorna koordinacija od početka do kraja." },
  { title: "Elegancija", description: "Stil i estetika u svakom detalju." },
  { title: "Pažnja prema detaljima", description: "Ništa ne ostavljamo slučajnosti." },
];
