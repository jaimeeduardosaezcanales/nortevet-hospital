"use client";

import Link from "next/link";
import { CalendarPlus, Printer } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Nota } from "@/components/piezas/Nota";
import { EQUIPO } from "@/data/equipo";
import { servicioPorId } from "@/data/servicios";
import { ABONO_CLP, SITE } from "@/data/sitio";
import { fechaLarga, formatoClp } from "@/lib/formato";
import { crearIcs } from "@/lib/ics";
import type { EstadoAbono } from "@/lib/mercadopago";
import { useHoy } from "@/lib/useHoy";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { leerComprobante } from "./borrador";
import { Esqueleto, Progreso } from "./Reserva";

const ABONO: Record<Exclude<EstadoAbono, "ninguno">, string> = {
  simulado: `Simulado: no se cobró nada. En un sitio real, aquí se pagan ${formatoClp(ABONO_CLP)}.`,
  aprobado: `${formatoClp(ABONO_CLP)} pagados. Se descuentan de la atención.`,
  pendiente: "Mercado Pago aún lo está procesando. Tu hora sigue reservada.",
  rechazado: "No se pagó. Tu hora sigue reservada y puedes pagar al llegar.",
  "sin-verificar": "No pudimos comprobar el pago. Escríbenos con tu código y lo revisamos.",
};

export function Comprobante({ codigo, abono }: { codigo: string; abono: EstadoAbono }) {
  const hoy = useHoy();
  if (!hoy) return <Esqueleto />;

  const c = leerComprobante();
  const servicio = servicioPorId(c?.servicioId);
  if (!c || !servicio || c.codigo !== codigo)
    return (
      <div className="mx-auto max-w-xl py-20">
        <h1 className="titulo-l">No encontramos esa reserva aquí</h1>
        <p className="mt-4 text-lg text-on-surface-variant">
          El comprobante solo se ve en la pestaña donde reservaste. Si tienes tu código, escríbenos.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/agendar" className="boton boton-primario">
            Hacer una reserva
          </Link>
          <a href={enlaceWhatsapp("Hola NorteVet, quiero consultar por mi reserva.")} target="_blank" rel="noreferrer" className="boton boton-linea">
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    );

  const profesional = EQUIPO.find((p) => p.id === c.profesionalId)?.nombre ?? "Primer médico disponible";
  const cuando = `${fechaLarga(c.fecha)}, ${c.hora}`;

  function descargar() {
    const ics = crearIcs({
      codigo: c!.codigo,
      titulo: `${servicio!.nombre} de ${c!.mascota} en ${SITE.name}`,
      detalle: `Código ${c!.codigo}. ${profesional}.\n${servicio!.preparacion}`,
      lugar: `${SITE.name}, ${SITE.sector}`,
      fecha: c!.fecha,
      hora: c!.hora,
      duracionMin: servicio!.duracionMin ?? 30,
    });
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${c!.codigo}.ics` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="pt-8 pb-20 lg:pt-12">
      <Progreso paso={4} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h1 className="titulo-l">Listo, esperamos a {c.mascota}</h1>
          {c.modo === "demo" && (
            <Nota clase="mt-6">
              <strong>Es una demostración.</strong> La reserva no se guardó ni se envió a nadie, y nadie te esperará ese día.
            </Nota>
          )}
          <dl className="mt-6 overflow-hidden rounded-lg bg-surface">
            <div className="grid gap-6 bg-primary-deep p-6 text-on-deep sm:grid-cols-[auto_1fr] sm:gap-12 sm:p-9">
              <div>
                <dt className="text-on-deep-variant">Código</dt>
                <dd className="titulo-l whitespace-nowrap text-perro">{c.codigo}</dd>
              </div>
              <div>
                <dt className="text-on-deep-variant">Cuándo</dt>
                <dd className="titulo-m mt-1 first-letter:uppercase">{cuando}</dd>
              </div>
            </div>
            <div className="divide-y divide-border px-6 py-3 sm:px-9 sm:py-5">
              <Fila que="Atención" valor={`${servicio.nombre}, desde ${formatoClp(servicio.desde)}`} />
              <Fila que="Profesional" valor={profesional} />
              <Fila que="Lugar" valor={`${SITE.name}, ${SITE.sector}`} />
              {abono !== "ninguno" && <Fila que="Abono" valor={ABONO[abono]} />}
            </div>
          </dl>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-lg bg-surface-alt p-6 sm:p-7">
            <h2 className="titulo-m">Antes de venir</h2>
            <p className="mt-2">{servicio.preparacion}</p>
            <p className="mt-2">Si no puedes llegar, avísanos hasta 24 horas antes.</p>
          </div>
          <div className="no-imprimir mt-6 grid gap-3">
            <button type="button" onClick={descargar} className="boton boton-primario">
              <CalendarPlus className="h-5 w-5" aria-hidden="true" /> Agregar al calendario
            </button>
            <a
              href={enlaceWhatsapp(`Hola NorteVet, reservé ${servicio.nombre} para ${c.mascota}: ${cuando}. Código ${c.codigo}.`)}
              target="_blank"
              rel="noreferrer"
              className="boton boton-linea"
            >
              <WhatsAppIcon className="h-5 w-5 fill-current" /> Enviar por WhatsApp
            </a>
            <button type="button" onClick={() => window.print()} className="boton boton-linea">
              <Printer className="h-5 w-5" aria-hidden="true" /> Imprimir comprobante
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Fila({ que, valor }: { que: string; valor: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 py-4 sm:grid-cols-[8rem_1fr]">
      <dt className="text-outline">{que}</dt>
      <dd className="text-lg">{valor}</dd>
    </div>
  );
}
