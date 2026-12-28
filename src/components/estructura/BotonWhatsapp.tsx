"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { enlaceWhatsapp } from "@/lib/whatsapp";

/** Solo aparece cuando cabe en el margen, fuera de la columna de 1320 px. */
export function BotonWhatsapp() {
  if (usePathname().startsWith("/agendar")) return null;
  return (
    <a
      href={enlaceWhatsapp("Hola NorteVet, tengo una consulta.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      className="no-imprimir fixed right-3 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary transition-colors hover:bg-primary-hover min-[1480px]:flex"
    >
      <WhatsAppIcon className="h-7 w-7 fill-current" />
    </a>
  );
}
