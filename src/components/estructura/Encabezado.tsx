"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { NAV, SITE } from "@/data/sitio";

export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const alEscape = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", alEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", alEscape);
    };
  }, [abierto]);

  return (
    <header className="no-imprimir sticky top-0 z-50 bg-surface">
      <div className="bg-surface">
        <div className="shell flex h-18 items-center justify-between gap-6 lg:h-20">
          <Link href="/" onClick={() => setAbierto(false)} className="flex min-h-11 items-center gap-2.5" aria-label="NorteVet, inicio">
            <Marca />
            <span className="font-display text-[1.6rem] font-extrabold tracking-[-0.045em] text-on-surface">{SITE.name}</span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const activa = ruta === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={activa ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-2.5 font-semibold whitespace-nowrap xl:px-3.5 transition-colors ${
                    activa ? "bg-surface-alt text-primary" : "text-on-surface hover:bg-surface-alt"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a href={`tel:${SITE.telefono}`} className="mr-2 hidden min-h-11 items-center gap-2 font-bold text-urgent hover:underline xl:inline-flex">
              <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.telefonoVisible}
            </a>
            <Link href="/agendar" className="boton boton-primario hidden whitespace-nowrap sm:inline-flex">
              Agendar hora
            </Link>
            <button
              type="button"
              onClick={() => setAbierto((v) => !v)}
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-alt lg:hidden"
            >
              {abierto ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-surface pb-28 lg:hidden"
        >
          <ul className="shell">
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-border">
                <Link
                  href={n.href}
                  onClick={() => setAbierto(false)}
                  aria-current={ruta === n.href ? "page" : undefined}
                  className="flex min-h-15 items-center font-display text-2xl font-extrabold tracking-tight aria-[current=page]:text-primary"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/** Mitad gato, mitad perro: una oreja en punta y otra caída. */
export function Marca({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path d="M18 10h-5.2L5.6 3.2C4.900 2.500 3.800 3 3.800 4V19.500C3.800 28 10 34 18 34Z" fill="#0a8be0" />
      <path d="M18 10h5C25.500 6.600 31.500 6.200 33.700 10.600C35.500 14.300 34.600 19.400 32.200 21.400C31.500 28.800 25.600 34 18 34Z" fill="var(--perro)" />
      <circle cx="11.700" cy="20" r="2" fill="#fff" />
      <circle cx="24.300" cy="20" r="2" fill="#0a2148" />
    </svg>
  );
}
