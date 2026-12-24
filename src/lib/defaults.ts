import type { BlogPost, GalleryItem, Package, Service } from "@/types/database";

export const DEFAULT_SITE_CONTENT: Record<string, string> = {
  hero_title: "EV Event Planning",
  hero_subtitle: "Planiramo događaje koji se pamte.",
  hero_description:
    "Od rođendana i venčanja do korporativnih događaja i privatnih proslava EV Event Planning kreira elegantne, organizovane i nezaboravne evente po meri klijenta.",
  hero_cta_primary: "Rezerviši konsultaciju",
  hero_cta_secondary: "Pogledaj pakete",
  hero_image:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&q=80",
  about_intro:
    "EV Event Planning je nastao 2026. godine sa idejom da svaki događaj bude pažljivo osmišljen, estetski usklađen i organizovan bez stresa za klijenta.",
  about_mission:
    "Naša misija je da svaki klijent doživi organizaciju događaja bez stresa.",
  about_style:
    "Naš stil organizacije kombinuje eleganciju i personalizovan pristup.",
  about_process:
    "Od prvog susreta do realizacije na dan događaja — mi vodimo ceo proces.",
  why_title: "Zašto EV Event Planning",
  why_description:
    "Jer verujemo da svaki događaj zaslužuje pažnju, stil i besprekornu organizaciju.",
  contact_cta:
    "Spremni ste da vaš događaj pretvorimo u iskustvo koje se pamti? Pošaljite nam upit i zajedno ćemo osmisliti proslavu po vašoj meri.",
  footer_description:
    "EV Event Planning — elegantna organizacija događaja po meri klijenta od 2026. godine.",
  instagram_url: "https://instagram.com/ev_eventplanning",
  phone: "0695568374",
};

export const DEFAULT_SERVICES: Service[] = [
  {
    id: "1",
    title: "Rođendani",
    slug: "rodjendani",
    short_description:
      "Kreativno planiranje i dekoracija rođendanskih proslava za decu, tinejdžere i odrasle.",
    full_description:
      "Naš tim kreira nezaboravne rođendanske proslave prilagođene uzrastu i željama slavljenika.",
    image_url:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    price: null,
    is_active: true,
    sort_order: 1,
    created_at: "",
    updated_at: "",
  },
  {
    id: "2",
    title: "Venčanja",
    slug: "vencanja",
    short_description:
      "Organizacija elegantnih venčanja, od koncepta i dekoracije do koordinacije celog dana.",
    full_description:
      "Venčanje je jedan od najvažnijih dana u životu. Mi kreiramo romantičnu atmosferu i koordiniramo sve detalje.",
    image_url:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    price: null,
    is_active: true,
    sort_order: 2,
    created_at: "",
    updated_at: "",
  },
  {
    id: "3",
    title: "Korporativni događaji",
    slug: "korporativni-dogadjaji",
    short_description:
      "Profesionalna organizacija promocija, proslava, team building događaja i konferencija.",
    full_description:
      "Profesionalna organizacija poslovnih događaja koja odražava vrednosti vaše kompanije.",
    image_url:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    price: null,
    is_active: true,
    sort_order: 3,
    created_at: "",
    updated_at: "",
  },
  {
    id: "4",
    title: "Privatne proslave",
    slug: "privatne-proslave",
    short_description:
      "Organizacija intimnih večera, veridbi, godišnjica i baby shower proslava.",
    full_description:
      "Intimne i posebne proslave zaslužuju posebnu pažnju i eleganciju.",
    image_url:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    price: null,
    is_active: true,
    sort_order: 4,
    created_at: "",
    updated_at: "",
  },
];

export const DEFAULT_PACKAGES: Package[] = [
  {
    id: "1",
    title: "Basic paket",
    slug: "basic",
    short_description: "Za manje proslave i osnovnu organizacionu podršku.",
    full_description: "Basic paket je idealan za manje proslave.",
    features: [
      "osnovne konsultacije",
      "predlog koncepta",
      "pomoć oko dekoracije",
      "osnovna koordinacija",
    ],
    price: null,
    show_price: false,
    is_custom: false,
    is_active: true,
    sort_order: 1,
    created_at: "",
    updated_at: "",
  },
  {
    id: "2",
    title: "Premium paket",
    slug: "premium",
    short_description: "Za klijente koji žele kompletnu organizaciju događaja.",
    full_description: "Premium paket obuhvata kompletnu organizaciju.",
    features: [
      "detaljno planiranje",
      "kompletan koncept događaja",
      "koordinacija dobavljača",
      "dekoracija",
      "organizacija programa",
      "podrška na dan događaja",
    ],
    price: null,
    show_price: false,
    is_custom: false,
    is_active: true,
    sort_order: 2,
    created_at: "",
    updated_at: "",
  },
  {
    id: "3",
    title: "Luxury paket",
    slug: "luxury",
    short_description: "Za luksuzne događaje sa potpunom organizacijom.",
    full_description: "Luxury paket predstavlja vrhunac naše ponude.",
    features: [
      "personalizovan koncept",
      "premium dekoracija",
      "kompletna organizacija",
      "koordinacija svih saradnika",
      "raspored događaja",
      "podrška pre, tokom i nakon događaja",
    ],
    price: null,
    show_price: false,
    is_custom: false,
    is_active: true,
    sort_order: 3,
    created_at: "",
    updated_at: "",
  },
  {
    id: "4",
    title: "Paket po dogovoru",
    slug: "po-dogovoru",
    short_description:
      "Cena i usluga se formiraju u skladu sa željama i budžetom.",
    full_description:
      "Niste sigurni koji paket je za vas? Kreiraćemo ponudu po meri vašeg događaja.",
    features: [
      "personalizovana ponuda",
      "fleksibilan budžet",
      "prilagođen obim usluga",
    ],
    price: null,
    show_price: false,
    is_custom: true,
    is_active: true,
    sort_order: 4,
    created_at: "",
    updated_at: "",
  },
];

export const DEFAULT_BLOG: BlogPost[] = [
  {
    id: "1",
    title: "Kako izgleda planiranje savršenog rođendana",
    slug: "kako-izgleda-planiranje-savrsenog-rodjendana",
    excerpt: "Saznajte korake do nezaboravne rođendanske proslave.",
    content:
      "Planiranje rođendana zahteva pažnju, kreativnost i dobru organizaciju.",
    cover_image_url:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    gallery_images: [],
    status: "published",
    published_at: new Date().toISOString(),
    created_at: "",
    updated_at: "",
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "1",
    title: "Rođendanska proslava",
    image_url:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    category: "rodjendani",
    sort_order: 1,
    created_at: "",
  },
  {
    id: "2",
    title: "Elegantno venčanje",
    image_url:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    category: "vencanja",
    sort_order: 2,
    created_at: "",
  },
];

export function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
