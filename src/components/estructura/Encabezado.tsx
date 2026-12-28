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
      <div className="bg-primary-deep text-on-deep">
        <div className="shell flex min-h-11 items-center justify-between gap-4 text-sm">
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#6ee7b7]" />
            <span>
              <strong className="font-semibold">Abierto ahora</strong>
              <span className="hidden sm:inline">. Urgencias las 24 horas, también festivos</span>
            </span>
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${SITE.telefono}`} className="hidden min-h-11 items-center gap-2 hover:underline md:inline-flex">
              <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.telefonoVisible}
            </a>
            <Link href="/urgencias#aviso" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              Avisar que voy en camino
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-surface">
        <div className="shell flex h-16 items-center justify-between gap-6 lg:h-18">
          <Link href="/" onClick={() => setAbierto(false)} className="flex min-h-11 items-center gap-2.5" aria-label="NorteVet, inicio">
            <Marca />
            <span className="font-display text-[1.45rem] font-semibold tracking-tight text-on-surface">{SITE.name}</span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const activa = ruta === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={activa ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center border-b-2 px-3 text-[0.95rem] font-medium transition-colors ${
                    activa ? "border-primary text-primary" : "border-transparent text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/agendar" className="boton boton-primario hidden sm:inline-flex">
              Agendar hora
            </Link>
            <button
              type="button"
              onClick={() => setAbierto((v) => !v)}
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-border-strong lg:hidden"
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
          className="absolute inset-x-0 top-full h-[calc(100dvh-6.75rem)] overflow-y-auto border-b border-border bg-surface pb-28 lg:hidden"
        >
          <ul className="shell">
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-border">
                <Link
                  href={n.href}
                  onClick={() => setAbierto(false)}
                  aria-current={ruta === n.href ? "page" : undefined}
                  className="flex min-h-15 items-center font-display text-2xl aria-[current=page]:text-primary"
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

/** Norte de brújula dentro de una huella: la marca en una sola forma. */
export function Marca({ className = "h-8 w-8 text-primary" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="6" cy="13.5" rx="2.9" ry="3.8" transform="rotate(-24 6 13.5)" />
      <ellipse cx="12.2" cy="7.2" rx="3" ry="4.1" transform="rotate(-8 12.2 7.2)" />
      <ellipse cx="19.8" cy="7.2" rx="3" ry="4.1" transform="rotate(8 19.8 7.2)" />
      <ellipse cx="26" cy="13.5" rx="2.9" ry="3.8" transform="rotate(24 26 13.5)" />
      <path d="M16 12.5 25 29l-9-4.2L7 29z" />
    </svg>
  );
}
