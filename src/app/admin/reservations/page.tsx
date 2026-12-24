"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminTable from "@/components/admin/AdminTable";
import { formatDateTime } from "@/lib/utils";
import { Loader2, Trash2 } from "lucide-react";
import type { Reservation, ReservationStatus } from "@/types/database";

const STATUSES: ReservationStatus[] = [
  "Novo",
  "Kontaktirano",
  "Potvrđeno",
  "Odbijeno",
  "Završeno",
];

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("reservations")
      .select("*")
      .order("created_at", { ascending: false });
    setReservations((data as Reservation[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = async (id: string, status: ReservationStatus) => {
    const supabase = createClient();
    await supabase.from("reservations").update({ status }).eq("id", id);
    fetchReservations();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Obrisati rezervaciju?")) return;
    const supabase = createClient();
    await supabase.from("reservations").delete().eq("id", id);
    fetchReservations();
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
      <h1 className="font-display mb-8 text-3xl font-semibold">Rezervacije</h1>
      <AdminTable<Reservation>
        data={reservations}
        keyField="id"
        columns={[
          {
            key: "name",
            label: "Ime",
            render: (r) => `${r.first_name} ${r.last_name}`,
          },
          { key: "phone", label: "Telefon" },
          { key: "email", label: "Email" },
          { key: "event_date", label: "Datum događaja" },
          { key: "event_type", label: "Tip" },
          { key: "selected_package", label: "Paket" },
          { key: "guest_count", label: "Gosti" },
          {
            key: "note",
            label: "Napomena",
            className: "max-w-[150px] truncate",
          },
          {
            key: "created_at",
            label: "Poslato",
            render: (r) => formatDateTime(r.created_at),
          },
          {
            key: "status",
            label: "Status",
            render: (r) => (
              <select
                value={r.status}
                onChange={(e) =>
                  updateStatus(r.id, e.target.value as ReservationStatus)
                }
                className="input-field !py-1 text-xs"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            ),
          },
          {
            key: "actions",
            label: "",
            render: (r) => (
              <button
                type="button"
                onClick={() => handleDelete(r.id)}
                className="text-red-500"
              >
                <Trash2 size={16} />
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}
