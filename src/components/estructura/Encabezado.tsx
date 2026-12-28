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
    <header className="no-imprimir sticky top-0 z-50 bg-bg">
      <div>
        <div className="shell flex h-18 items-center justify-between gap-6 lg:h-20">
          <Link href="/" onClick={() => setAbierto(false)} className="flex min-h-11 items-center gap-2.5" aria-label="NorteVet, inicio">
            <Marca />
            <span className="font-display text-[1.6rem] font-bold tracking-[-0.035em] text-on-surface">{SITE.name}</span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const activa = ruta === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={activa ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-2.5 font-medium whitespace-nowrap xl:px-3.5 transition-colors ${
                    activa ? "bg-surface-alt text-primary" : "text-on-surface hover:bg-surface-alt"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a href={`tel:${SITE.telefono}`} className="mr-2 hidden min-h-11 items-center gap-2 font-semibold text-urgent hover:underline xl:inline-flex">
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
              className="inline-flex h-12 w-12 items-center justify-center rounded-full lg:hidden"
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
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-bg pb-28 lg:hidden"
        >
          <ul className="shell">
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-border">
                <Link
                  href={n.href}
                  onClick={() => setAbierto(false)}
                  aria-current={ruta === n.href ? "page" : undefined}
                  className="flex min-h-15 items-center font-display text-2xl font-semibold tracking-tight aria-[current=page]:text-primary"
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

export function Marca({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-naranja ${className}`} aria-hidden="true">
      <path d="M12 11.5c-3 0-6 3.2-6 6 0 2 1.5 3 3 3 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.5 0 3-1 3-3 0-2.8-3-6-6-6" />
      <ellipse cx="8.7" cy="6" rx="2.1" ry="3" />
      <ellipse cx="15.3" cy="6" rx="2.1" ry="3" />
      <ellipse cx="4" cy="11" rx="1.9" ry="2.6" />
      <ellipse cx="20" cy="11" rx="1.9" ry="2.6" />
    </svg>
  );
}
