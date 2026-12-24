-- Seed data for EV Event Planning

-- Hero & site content
INSERT INTO site_content (key, value) VALUES
  ('hero_title', 'EV Event Planning'),
  ('hero_subtitle', 'Planiramo događaje koji se pamte.'),
  ('hero_description', 'Od rođendana i venčanja do korporativnih događaja i privatnih proslava EV Event Planning kreira elegantne, organizovane i nezaboravne evente po meri klijenta.'),
  ('hero_cta_primary', 'Rezerviši konsultaciju'),
  ('hero_cta_secondary', 'Pogledaj pakete'),
  ('hero_image', 'https://images.unsplash.com/photo-1519167758481-83f29da8c2f3?w=1920&q=80'),
  ('about_intro', 'EV Event Planning je nastao 2026. godine sa idejom da svaki događaj bude pažljivo osmišljen, estetski usklađen i organizovan bez stresa za klijenta. Naš cilj je da od prve ideje do poslednjeg detalja kreiramo događaj koji ima atmosferu, stil i emociju.'),
  ('about_mission', 'Naša misija je da svaki klijent doživi organizaciju događaja bez stresa, uz punu podršku i kreativnost našeg tima.'),
  ('about_style', 'Naš stil organizacije kombinuje eleganciju, pažnju prema detaljima i personalizovan pristup svakom događaju.'),
  ('about_process', 'Od prvog susreta i konsultacije, preko kreiranja koncepta i koordinacije, do realizacije na dan događaja — mi vodimo ceo proces.'),
  ('why_title', 'Zašto EV Event Planning'),
  ('why_description', 'Jer verujemo da svaki događaj zaslužuje pažnju, stil i besprekornu organizaciju.'),
  ('contact_cta', 'Spremni ste da vaš događaj pretvorimo u iskustvo koje se pamti? Pošaljite nam upit i zajedno ćemo osmisliti proslavu po vašoj meri.'),
  ('footer_description', 'EV Event Planning — elegantna organizacija događaja po meri klijenta od 2026. godine.'),
  ('instagram_url', 'https://instagram.com/ev_eventplanning'),
  ('phone', '0695568374')
ON CONFLICT (key) DO NOTHING;

-- Services
INSERT INTO services (title, slug, short_description, full_description, image_url, sort_order) VALUES
  ('Rođendani', 'rodjendani', 'Kreativno planiranje i dekoracija rođendanskih proslava za decu, tinejdžere i odrasle.', 'Naš tim kreira nezaboravne rođendanske proslave prilagođene uzrastu i željama slavljenika. Od tematske dekoracije i zabavnog programa do koordinacije celog dana — mi brinemo o svakom detalju.', 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80', 1),
  ('Venčanja', 'vencanja', 'Organizacija elegantnih venčanja, od koncepta i dekoracije do koordinacije celog dana.', 'Venčanje je jedan od najvažnijih dana u životu. Mi kreiramo romantičnu atmosferu, koordiniramo dobavljače i brinemo da sve teče besprekorno — od ceremonije do poslednjeg plesa.', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', 2),
  ('Korporativni događaji', 'korporativni-dogadjaji', 'Profesionalna organizacija promocija, proslava, team building događaja, konferencija i poslovnih okupljanja.', 'Profesionalna organizacija poslovnih događaja koja odražava vrednosti vaše kompanije. Od konferencija i promocija do team building aktivnosti — mi obezbeđujemo besprekoran protok događaja.', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', 3),
  ('Privatne proslave', 'privatne-proslave', 'Organizacija intimnih večera, veridbi, godišnjica, baby shower proslava i drugih privatnih događaja.', 'Intimne i posebne proslave zaslužuju posebnu pažnju. Organizujemo veridbe, godišnjice, baby shower-e i druge privatne događaje sa elegancijom i toplinom.', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80', 4)
ON CONFLICT (slug) DO NOTHING;

-- Packages
INSERT INTO packages (title, slug, short_description, full_description, features, show_price, is_custom, sort_order) VALUES
  ('Basic paket', 'basic', 'Za manje proslave i osnovnu organizacionu podršku.', 'Basic paket je idealan za manje proslave gde vam je potrebna osnovna organizaciona podrška i stručno vođenje.', '["osnovne konsultacije", "predlog koncepta", "pomoć oko dekoracije", "osnovna koordinacija"]'::jsonb, false, false, 1),
  ('Premium paket', 'premium', 'Za klijente koji žele kompletnu organizaciju događaja.', 'Premium paket obuhvata kompletnu organizaciju vašeg događaja sa detaljnim planiranjem i koordinacijom svih aspekata.', '["detaljno planiranje", "kompletan koncept događaja", "koordinacija dobavljača", "dekoracija", "organizacija programa", "podrška na dan događaja"]'::jsonb, false, false, 2),
  ('Luxury paket', 'luxury', 'Za luksuzne događaje sa potpunom organizacijom i premium detaljima.', 'Luxury paket predstavlja vrhunac naše ponude — potpuna organizacija sa premium detaljima i personalizovanim pristupom.', '["personalizovan koncept", "premium dekoracija", "kompletna organizacija", "koordinacija svih saradnika", "raspored događaja", "podrška pre, tokom i nakon događaja"]'::jsonb, false, false, 3),
  ('Paket po dogovoru', 'po-dogovoru', 'Cena i usluga se formiraju u skladu sa željama, budžetom, vrstom događaja i brojem gostiju.', 'Niste sigurni koji paket je za vas? Kreiraćemo ponudu po meri vašeg događaja. Svaki detalj se prilagođava vašim željama i budžetu.', '["personalizovana ponuda", "fleksibilan budžet", "prilagođen obim usluga"]'::jsonb, false, true, 4)
ON CONFLICT (slug) DO NOTHING;

-- Blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, cover_image_url, status, published_at) VALUES
  ('Kako izgleda planiranje savršenog rođendana', 'kako-izgleda-planiranje-savrsenog-rodjendana', 'Saznajte korake do nezaboravne rođendanske proslave.', 'Planiranje rođendana zahteva pažnju, kreativnost i dobru organizaciju. U ovom članku delimo naše iskustvo i savete za savršenu proslavu.', 'https://images.unsplash.com/photo-1464349153735-7db50ed83c7b?w=800&q=80', 'published', NOW()),
  ('Šta sve treba pripremiti pre venčanja', 'sta-sve-treba-pripremiti-pre-vencanja', 'Kompletan vodič za pripremu venčanja bez stresa.', 'Venčanje je veliki događaj koji zahteva detaljno planiranje. Evo šta sve treba pripremiti unapred da biste uživali u svom posebnom danu.', 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', 'published', NOW()),
  ('Ideje za elegantne privatne proslave', 'ideje-za-elegantne-privatne-proslave', 'Inspiracija za intimne i luksuzne proslave.', 'Privatne proslave mogu biti jednako spektakularne kao veliki događaji. Podelimo naše omiljene ideje za elegantne intimne proslave.', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', 'published', NOW()),
  ('Kako organizovati korporativni događaj bez stresa', 'kako-organizovati-korporativni-dogadjaj-bez-stresa', 'Profesionalni saveti za uspešan poslovni događaj.', 'Korporativni događaji zahtevaju profesionalan pristup i preciznu organizaciju. Saznajte kako da organizujete događaj koji ostavlja utisak.', 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80', 'published', NOW())
ON CONFLICT (slug) DO NOTHING;

-- Gallery
INSERT INTO gallery (title, image_url, category, sort_order) VALUES
  ('Rođendanska proslava', 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80', 'rodjendani', 1),
  ('Elegantno venčanje', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80', 'vencanja', 2),
  ('Korporativni event', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', 'korporativni', 3),
  ('Privatna proslava', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80', 'privatne', 4),
  ('Rođendanska dekoracija', 'https://images.unsplash.com/photo-1464349153735-7db50ed83c7b?w=600&q=80', 'rodjendani', 5),
  ('Venčanski sto', 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80', 'vencanja', 6);
