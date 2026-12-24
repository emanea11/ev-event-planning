"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";

interface FormData {
  full_name: string;
  email: string;
  phone: string;
  message: string;
}

const initialForm: FormData = {
  full_name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = (): string | null => {
    if (!form.full_name.trim()) return "Ime i prezime je obavezno.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Unesite ispravan email.";
    if (!form.message.trim()) return "Poruka je obavezna.";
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
    const { error: submitError } = await supabase.from("contact_messages").insert({
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      message: form.message.trim(),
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
          Poruka poslata!
        </h3>
        <p className="text-charcoal-light">
          Hvala na poruci. Kontaktiraćemo vas uskoro.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="btn-outline-gold mt-6"
        >
          Pošalji novu poruku
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 shadow-md">
      {error && (
        <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm tracking-wider text-charcoal uppercase">
            Ime i Prezime *
          </label>
          <input
            type="text"
            className="input-field"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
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
            Broj telefona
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
            Poruka *
          </label>
          <textarea
            rows={5}
            className="input-field resize-none"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>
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
          "Pošalji poruku"
        )}
      </button>
    </form>
  );
}
