import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";
import { getPackages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Rezervacije",
  description:
    "Rezervišite konsultaciju za organizaciju vašeg događaja — EV Event Planning.",
};

export default async function ReservationsPage() {
  const packages = await getPackages();

  return (
    <>
      <section className="bg-charcoal pt-32 pb-16 text-white">
        <div className="container-custom px-4 text-center md:px-8">
          <p className="mb-2 text-sm tracking-[0.3em] text-gold uppercase">
            Rezervacije
          </p>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">
            Rezervišite konsultaciju
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Popunite formu i kontaktiraćemo vas u najkraćem roku.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <ReservationForm packages={packages} />
        </div>
      </section>
    </>
  );
}
