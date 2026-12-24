"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { EVENT_TYPES } from "@/types/database";
import type { Package } from "@/types/database";
import { Loader2 } from "lucide-react";

interface ReservationFormProps {
  packages: Package[];
}

interface FormData {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  event_date: string;
  event_type: string;
  selected_package: string;
  guest_count: string;
  note: string;
}

const initialForm: FormData = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  event_date: "",
  event_type: "",
  selected_package: "",
  guest_count: "",
  note: "",
};

export default function ReservationForm({ packages }: ReservationFormProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = (): string | null => {
    if (!form.first_name.trim()) return "Ime je obavezno.";
    if (!form.last_name.trim()) return "Prezime je obavezno.";
    if (!form.phone.trim()) return "Broj telefona je obavezan.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Unesite ispravan email.";
    if (!form.event_type) return "Izaberite tip događaja.";
    if (!form.selected_package) return "Izaberite paket.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error: submitError } = await supabase.from("reservations").insert({
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      event_date: form.event_date || null,
      event_type: form.event_type,
      selected_package: form.selected_package,
      guest_count: form.guest_count ? parseInt(form.guest_count, 10) : null,
      note: form.note.trim() || null,
      status: "Novo",
    });

    setLoading(false);

    if (submitError) {
      setError("Došlo je do greške. Pokušajte ponovo.");
      return;
    }

    setSuccess(true);
    setForm(initialForm);
  };

  if (success) {
    return (
      <div className="fade-in bg-white p-10 text-center shadow-md">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/20">
          <span className="text-2xl text-gold">✓</span>
        </div>
        <h3 className="font-display mb-2 text-2xl font-semibold text-charcoal">
          Hvala!
        </h3>
        <p className="text-charcoal-light">
          Kontaktiraćemo vas u najkraćem roku.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="btn-outline-gold mt-6"
        >
          Pošalji novu rezervaciju
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 shadow-md md:p-10">
      {error && (
        <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Ime *
          </label>
          <input
            type="text"
            className="input-field"
            value={form.first_name}
            onChange={(e) => setForm({ ...form, first_name: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Prezime *
          </label>
          <input
            type="text"
            className="input-field"
            value={form.last_name}
            onChange={(e) => setForm({ ...form, last_name: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Broj telefona *
          </label>
          <input
            type="tel"
            className="input-field"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Email *
          </label>
          <input
            type="email"
            className="input-field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Datum događaja
          </label>
          <input
            type="date"
            className="input-field"
            value={form.event_date}
            onChange={(e) => setForm({ ...form, event_date: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Broj gostiju
          </label>
          <input
            type="number"
            min="1"
            className="input-field"
            value={form.guest_count}
            onChange={(e) => setForm({ ...form, guest_count: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Tip događaja / usluga *
          </label>
          <select
            className="input-field"
            value={form.event_type}
            onChange={(e) => setForm({ ...form, event_type: e.target.value })}
          >
            <option value="">Izaberite...</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Izbor paketa *
          </label>
          <select
            className="input-field"
            value={form.selected_package}
            onChange={(e) =>
              setForm({ ...form, selected_package: e.target.value })
            }
          >
            <option value="">Izaberite...</option>
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.title}>
                {pkg.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
          Napomena
        </label>
        <textarea
          rows={4}
          className="input-field resize-none"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary mt-8 flex w-full items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Slanje...
          </>
        ) : (
          "Pošalji rezervaciju"
        )}
      </button>
    </form>
  );
}
