"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminTable from "@/components/admin/AdminTable";
import { formatDateTime } from "@/lib/utils";
import { Loader2, Trash2 } from "lucide-react";
import type { ContactMessage, ContactStatus } from "@/types/database";

const STATUSES: ContactStatus[] = ["Novo", "Pročitano", "Odgovoreno"];

export default function AdminContactsPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    setMessages((data as ContactMessage[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const updateStatus = async (id: string, status: ContactStatus) => {
    const supabase = createClient();
    await supabase.from("contact_messages").update({ status }).eq("id", id);
    fetchMessages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Obrisati poruku?")) return;
    const supabase = createClient();
    await supabase.from("contact_messages").delete().eq("id", id);
    fetchMessages();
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
      <h1 className="font-display mb-8 text-3xl font-semibold">
        Kontakt poruke
      </h1>
      <AdminTable<ContactMessage>
        data={messages}
        keyField="id"
        columns={[
          { key: "full_name", label: "Ime" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Telefon" },
          {
            key: "message",
            label: "Poruka",
            className: "max-w-[200px]",
            render: (m) => (
              <span className="line-clamp-2">{m.message}</span>
            ),
          },
          {
            key: "created_at",
            label: "Datum",
            render: (m) => formatDateTime(m.created_at),
          },
          {
            key: "status",
            label: "Status",
            render: (m) => (
              <select
                value={m.status}
                onChange={(e) =>
                  updateStatus(m.id, e.target.value as ContactStatus)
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
            render: (m) => (
              <button
                type="button"
                onClick={() => handleDelete(m.id)}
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
