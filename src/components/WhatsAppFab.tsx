"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab({
  label = "¿Urgencia o consulta?",
  message = "Hola NorteVet, quiero consultar por una hora o urgencia veterinaria en Valdivia.",
}: {
  label?: string;
  message?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = SITE.whatsappHref(message);

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 transition-all duration-300 sm:bottom-6 sm:right-6 ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-90 opacity-0"
      }`}
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="hidden cursor-pointer whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-neutral-800 shadow-lg shadow-black/10 transition-colors hover:bg-neutral-50 sm:inline-flex"
      >
        {label}
      </a>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Hablar por WhatsApp con ${SITE.name}`}
        className="flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-[#25D366] to-[#1EBE5A] text-white shadow-xl shadow-emerald-950/20 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#20bd5a] hover:to-[#1aa94f] hover:shadow-2xl active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7 fill-white" />
      </a>
    </div>
  );
}
