"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  {
    "label": "Especialidades",
    "href": "#especialidades"
  },
  {
    "label": "Agendar",
    "href": "#agendar"
  },
  {
    "label": "Ubicación",
    "href": "#ubicacion"
  }
];

export function Navbar({ ctaLabel = "Contactar", ctaHref = "#contacto" }: { ctaLabel?: string; ctaHref?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-20 border-b border-ghost glass">
      <div className="shell flex h-full items-center justify-between gap-6">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-on-surface">
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-on-surface-variant transition-colors hover:text-on-surface"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          
          <Link
            href={ctaHref}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-ghost-strong px-4 text-sm font-medium text-on-surface transition-colors hover:bg-raised"
          >
            {ctaLabel}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ghost text-on-surface"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-b border-ghost bg-bg px-5 py-6 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Navegación móvil">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base text-on-surface-variant hover:text-on-surface"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-on-primary"
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
