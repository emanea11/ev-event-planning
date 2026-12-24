"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Image,
  Briefcase,
  Package,
  Calendar,
  Mail,
  BookOpen,
  Images,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/content", label: "Tekstovi sajta", icon: FileText },
  { href: "/admin/images", label: "Slike", icon: Image },
  { href: "/admin/services", label: "Usluge", icon: Briefcase },
  { href: "/admin/packages", label: "Paketi", icon: Package },
  { href: "/admin/reservations", label: "Rezervacije", icon: Calendar },
  { href: "/admin/contacts", label: "Kontakt poruke", icon: Mail },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/gallery", label: "Galerija", icon: Images },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const NavContent = () => (
    <>
      <div className="mb-8 px-4">
        <Link href="/admin" className="font-display text-xl font-semibold text-white">
          EV <span className="text-gold">Admin</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-gold/20 text-gold"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          className="mb-2 flex items-center gap-3 rounded px-3 py-2.5 text-sm text-white/70 hover:text-white"
        >
          ← Nazad na sajt
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-sm text-white/70 hover:text-red-400"
        >
          <LogOut size={18} />
          Odjavi se
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 rounded bg-charcoal p-2 text-white lg:hidden"
        aria-label="Meni"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className="hidden w-64 shrink-0 flex-col bg-charcoal lg:flex lg:fixed lg:inset-y-0">
        <div className="flex h-full flex-col py-6">
          <NavContent />
        </div>
      </aside>

      {open && (
        <aside className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex w-64 flex-col bg-charcoal py-6">
            <NavContent />
          </div>
        </aside>
      )}
    </>
  );
}
