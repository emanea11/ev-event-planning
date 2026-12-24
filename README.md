# EV Event Planning

Moderan, responzivan sajt za organizaciju događaja — rođendani, venčanja, korporativni događaji i privatne proslave.

## Tehnologije

- **Next.js** (App Router)
- **Tailwind CSS**
- **Supabase** (baza, autentifikacija, storage)
- **Framer Motion** (animacije)

## Pokretanje projekta

### 1. Instalacija

```bash
npm install
```

### 2. Podešavanje okruženja

Kopirajte `.env.local.example` u `.env.local` i popunite vrednosti:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Supabase setup

1. Kreirajte novi projekat na [supabase.com](https://supabase.com)
2. U **SQL Editor** pokrenite:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/seed.sql` (početni podaci)
   - `supabase/storage.sql` (storage bucket-i i politike)
3. U **Storage** proverite da postoje bucket-i: `site-images`, `blog-images`, `gallery-images`

### 4. Tabele u bazi

| Tabela | Opis |
|--------|------|
| `site_content` | Editabilni tekstovi sajta (key-value) |
| `services` | Usluge |
| `packages` | Paketi |
| `reservations` | Rezervacije iz forme |
| `contact_messages` | Kontakt poruke |
| `blog_posts` | Blog članci |
| `gallery` | Galerija slika |

### 5. Kreiranje admin naloga

1. Otvorite Supabase Dashboard → **Authentication** → **Users**
2. Kliknite **Add user** → **Create new user**
3. Unesite email i lozinku za admina
4. Sačuvajte kredencijale

### 6. Pokretanje

**Glavni sajt (port 5000):**

```bash
npm run dev
```

Otvorite: [http://localhost:5000](http://localhost:5000)

**Admin panel (port 5001):**

```bash
npm run dev:admin
```

Otvorite: [http://localhost:5001/admin](http://localhost:5001/admin)

> Oba porta pokreću istu aplikaciju. Admin je dostupan na `/admin` na oba porta.

### 7. Ulaz u admin panel

1. Idite na `/admin/login`
2. Prijavite se email-om i lozinkom kreiranim u Supabase Auth
3. Nakon prijave preusmerava na `/admin` dashboard

## Struktura sajta

| Stranica | Ruta |
|----------|------|
| Početna | `/` |
| O nama | `/o-nama` |
| Usluge | `/usluge` |
| Paketi | `/paketi` |
| Galerija | `/galerija` |
| Blog | `/blog` |
| Rezervacije | `/rezervacije` |
| Kontakt | `/kontakt` |
| Admin | `/admin` |

## Admin panel

Sidebar sekcije:

- **Dashboard** — pregled statistike
- **Tekstovi sajta** — hero, o nama, kontakt, footer...
- **Slike** — upload i hero slika
- **Usluge** — CRUD usluga
- **Paketi** — CRUD paketa (Paket po dogovoru se ne briše)
- **Rezervacije** — pregled i statusi
- **Kontakt poruke** — pregled i statusi
- **Blog** — CRUD sa slikama u tekstu
- **Galerija** — CRUD sa kategorijama

## Produkcija

```bash
npm run build
npm start
```

## GitHub

```bash
git init
git add .
git commit -m "Initial commit: EV Event Planning website"
git remote add origin <your-repo-url>
git push -u origin main
```
