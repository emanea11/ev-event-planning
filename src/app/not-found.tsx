import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display mb-4 text-6xl font-semibold text-gold">404</h1>
      <p className="mb-8 text-charcoal-light">Stranica nije pronađena.</p>
      <Link href="/" className="btn-primary">
        Nazad na početnu
      </Link>
    </div>
  );
}
