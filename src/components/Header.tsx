"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Početna" },
  { href: "/o-nama", label: "O nama" },
  { href: "/usluge", label: "Usluge" },
  { href: "/paketi", label: "Paketi" },
  { href: "/galerija", label: "Galerija" },
  { href: "/blog", label: "Blog" },
  { href: "/rezervacije", label: "Rezervacije" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="container-custom flex items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="group">
          <span className="font-display text-xl font-semibold tracking-wide text-charcoal md:text-2xl">
            EV <span className="text-gold transition-colors group-hover:text-gold-dark">Event</span> Planning
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative text-sm tracking-wider uppercase transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:text-gold hover:after:w-full",
                pathname === link.href ? "text-gold after:w-full" : "text-charcoal"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="text-charcoal transition-colors hover:text-gold lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-champagne bg-white transition-all duration-500 lg:hidden",
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "border-b border-champagne py-3 text-sm tracking-wider uppercase transition-colors hover:text-gold",
                pathname === link.href ? "text-gold" : "text-charcoal"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
