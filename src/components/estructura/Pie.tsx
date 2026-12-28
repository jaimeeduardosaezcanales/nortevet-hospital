import Link from "next/link";
import { HORARIOS } from "@/data/horarios";
import { AVISO_DEMO, NAV, SITE } from "@/data/sitio";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { Marca } from "./Encabezado";

export function Pie() {
  return (
    <footer className="no-imprimir bg-primary-deep pb-24 text-on-deep lg:pb-0">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-2.5 font-display text-2xl font-semibold">
            <Marca className="h-8 w-8" /> {SITE.name}
          </p>
          <p className="mt-3 max-w-sm text-on-deep-variant">
            {SITE.descriptor}. {SITE.sector}, {SITE.region}.
          </p>
        </div>
        <nav aria-label="Pie de página" className="lg:col-span-3">
          <ul>
            {[...NAV, { href: "/agendar", label: "Agendar hora" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-11 items-center hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sm:col-span-2 lg:col-span-4">
          <dl className="space-y-3">
            {HORARIOS.map((h) => (
              <div key={h.dias} className="flex justify-between gap-6 border-b border-white/15 pb-3">
                <dt>
                  {h.dias}
                  <span className="block text-sm text-on-deep-variant">{h.detalle}</span>
                </dt>
                <dd className="shrink-0">{h.horas}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <a href={`tel:${SITE.telefono}`} className="inline-flex min-h-11 items-center hover:underline">
              {SITE.telefonoVisible}
            </a>
            <a href={enlaceWhatsapp("Hola NorteVet, tengo una consulta.")} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:underline">
              WhatsApp
            </a>
            <a href={`mailto:${SITE.correo}`} className="inline-flex min-h-11 items-center hover:underline">
              {SITE.correo}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="shell py-5 text-sm text-on-deep-variant">
          {AVISO_DEMO}{" "}
          <a href="https://studioonyx.cl" className="underline underline-offset-4 hover:text-on-deep">
            studioonyx.cl
          </a>
        </p>
      </div>
    </footer>
  );
}
