"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import { SITE } from "@/data/sitio";

/** En celular es una barra fija y opaca: no flota sobre el texto. El pie y <main> le reservan espacio. */
export function BarraMovil() {
  if (usePathname().startsWith("/agendar")) return null;
  return (
    <div className="no-imprimir fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <a href={`tel:${SITE.telefono}`} className="boton boton-urgente px-2">
          <Phone className="h-4 w-4" aria-hidden="true" /> Urgencia
        </a>
        <Link href="/agendar" className="boton boton-primario px-2">
          <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Agendar
        </Link>
      </div>
    </div>
  );
}
