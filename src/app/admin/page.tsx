import { createClient } from "@/lib/supabase/server";
import AdminTable from "@/components/admin/AdminTable";
import { formatDateTime } from "@/lib/utils";
import type { Reservation } from "@/types/database";
import { Calendar, Mail, BookOpen, Images } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="rounded border border-gold/30 bg-champagne/30 p-8">
        <h1 className="font-display mb-4 text-2xl font-semibold">Dashboard</h1>
        <p className="text-charcoal-light">
          Supabase nije konfigurisan. Dodajte kredencijale u <code>.env.local</code> fajl.
        </p>
      </div>
    );
  }

  const [
    { count: reservationsCount },
    { count: contactsCount },
    { count: blogsCount },
    { count: galleryCount },
    { data: recentReservations },
  ] = await Promise.all([
    supabase.from("reservations").select("*", { count: "exact", head: true }),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }),
    supabase.from("blog_posts").select("*", { count: "exact", head: true }),
    supabase.from("gallery").select("*", { count: "exact", head: true }),
    supabase
      .from("reservations")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const stats = [
    { label: "Rezervacije", value: reservationsCount ?? 0, icon: Calendar },
    { label: "Kontakt poruke", value: contactsCount ?? 0, icon: Mail },
    { label: "Blogovi", value: blogsCount ?? 0, icon: BookOpen },
    { label: "Galerija", value: galleryCount ?? 0, icon: Images },
  ];

  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-semibold text-charcoal">
        Dashboard
      </h1>

      <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded border border-champagne bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne">
                <Icon size={22} className="text-gold" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-charcoal">
                  {stat.value}
                </p>
                <p className="text-sm text-charcoal-light">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="font-display mb-4 text-xl font-semibold">
        Poslednje rezervacije
      </h2>
      <AdminTable<Reservation>
        data={(recentReservations as Reservation[]) ?? []}
        keyField="id"
        emptyMessage="Nema rezervacija."
        columns={[
          {
            key: "name",
            label: "Ime",
            render: (r) => `${r.first_name} ${r.last_name}`,
          },
          { key: "email", label: "Email" },
          { key: "event_type", label: "Tip" },
          { key: "status", label: "Status" },
          {
            key: "created_at",
            label: "Datum",
            render: (r) => formatDateTime(r.created_at),
          },
        ]}
      />
    </div>
  );
}
