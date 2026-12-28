"use client";

import Link from "next/link";
import { useState } from "react";
import { Printer } from "lucide-react";
import { PACIENTES } from "@/data/pacientes-demo";
import { SITE } from "@/data/sitio";
import { ESPECIES, type Especie } from "@/data/tipos";
import { fechaCorta } from "@/lib/formato";
import { useHoy } from "@/lib/useHoy";
import { TarjetaCarnet } from "./Carnet";
import { Opciones } from "./Opciones";
import { PanelLaboratorio } from "./PanelLaboratorio";

const VISTAS = [
  { id: "historial", label: "Historial" },
  { id: "examenes", label: "Exámenes" },
  { id: "receta", label: "Receta" },
] as const;
type Vista = (typeof VISTAS)[number]["id"];

const AVISOS = [
  { id: "7", label: "7 días antes" },
  { id: "3", label: "3 días antes" },
  { id: "1", label: "El día antes" },
];

export function CarnetCompleto() {
  const hoy = useHoy();
  const [especie, setEspecie] = useState<Especie>("perro");
  const [vista, setVista] = useState<Vista>("historial");
  const [aviso, setAviso] = useState("7");
  const p = PACIENTES[especie];
  const fecha = (dias: number) => (hoy ? fechaCorta(hoy, dias) : "…");
  const proxima = p.vacunas.reduce((a, b) => (b.proxima < a.proxima ? b : a));

  return (
    <>
      <section className="no-imprimir shell pb-16">
        <div className="max-w-md">
          <Opciones legend="Paciente de ejemplo" name="paciente" opciones={ESPECIES.map((e) => ({ id: e.id, label: PACIENTES[e.id].nombre, detalle: e.label }))} valor={especie} onChange={setEspecie} columnas="grid-cols-2" />
        </div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <TarjetaCarnet paciente={p} />
          <div className="rounded-lg border border-border bg-surface p-5 sm:p-7">
            <Opciones legend="Ver" name="vista" opciones={[...VISTAS]} valor={vista} onChange={setVista} columnas="grid-cols-3" />
            <div key={vista + especie} className="aparecer mt-6">
              {vista === "historial" && (
                <ol>
                  {p.historial.map((h) => (
                    <li key={h.hace} className="border-t border-border py-4">
                      <p className="font-mono text-sm text-outline">{fecha(-h.hace)}</p>
                      <p className="mt-0.5 font-semibold">{h.titulo}</p>
                      <p className="text-on-surface-variant">{h.detalle}</p>
                    </li>
                  ))}
                </ol>
              )}
              {vista === "examenes" && <PanelLaboratorio paciente={p} />}
              {vista === "receta" && (
                <div className="border-t border-border pt-4">
                  <p className="font-mono text-sm text-outline">{fecha(-p.historial[0].hace)}</p>
                  <p className="titulo-m mt-1 font-display font-medium">{p.receta.nombre}</p>
                  <p className="mt-1 text-lg">{p.receta.indicacion}</p>
                  <p className="mt-5 text-sm text-on-surface-variant">Ejemplo ilustrativo. No uses esta indicación en tu mascota.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="no-imprimir bg-surface-alt">
        <div className="shell seccion grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="titulo-l">El recordatorio llega solo</h2>
            <p className="mt-4 mb-8 max-w-md text-on-surface-variant">
              Elige con cuánta anticipación avisar. Así lo vería el tutor de {p.nombre} en WhatsApp.
            </p>
            <Opciones legend="Enviar aviso" name="aviso" opciones={AVISOS} valor={aviso} onChange={setAviso} columnas="max-w-lg grid-cols-3" />
          </div>
          <div role="status" className="rounded-lg bg-primary-deep p-5 sm:p-8">
            <p className="text-center text-sm text-on-deep-variant">
              Simulación del {hoy ? fechaCorta(hoy, proxima.proxima - Number(aviso)) : "…"}, 10:00
            </p>
            <div key={aviso + especie} className="aparecer mt-4 max-w-sm rounded-lg rounded-tl-none bg-surface p-4">
              <p className="font-semibold text-primary">{SITE.name}</p>
              <p className="mt-1">
                Hola, a {p.nombre} le toca {proxima.nombre.toLowerCase()} el{" "}
                <span className="whitespace-nowrap">{fecha(proxima.proxima)}</span>
                {aviso === "1" ? ", mañana" : `, en ${aviso} días`}. ¿Reservamos la hora?
              </p>
              <p className="mt-1 text-right text-xs text-outline">10:00</p>
            </div>
            <Link href={`/agendar?especie=${especie}&motivo=${encodeURIComponent(`${proxima.nombre} de ${p.nombre}`)}`} className="boton boton-linea mt-4 w-full max-w-sm">
              Reservar hora
            </Link>
          </div>
        </div>
      </section>

      <section className="shell seccion grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="no-imprimir lg:col-span-4">
          <h2 className="titulo-l">El certificado, listo para imprimir</h2>
          <p className="mt-4 text-on-surface-variant">Para viajes, guarderías o peluquerías, con los datos que ya están en la ficha.</p>
          <button type="button" onClick={() => window.print()} className="boton boton-primario mt-6">
            <Printer className="h-5 w-5" aria-hidden="true" /> Imprimir muestra
          </button>
        </div>
        <article className="border border-border-strong bg-surface p-6 sm:p-10 lg:col-span-8">
          <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-on-surface pb-5">
            <div>
              <p className="font-display text-2xl font-semibold">{SITE.name}</p>
              <p className="text-sm text-on-surface-variant">{SITE.sector}</p>
            </div>
            <p className="border-2 border-accent px-3 py-1 font-semibold text-accent">Muestra sin validez</p>
          </header>
          <h3 className="titulo-m mt-6">Certificado de control sanitario</h3>
          <dl className="mt-5 grid gap-x-10 sm:grid-cols-2">
            {[
              ["Paciente", p.nombre],
              ["Descripción", p.ficha],
              ["Peso", p.peso],
              ["Microchip", p.microchip],
              ["Emitido", fecha(0)],
              ["Último control", fecha(-p.historial[0].hace)],
            ].map(([que, valor]) => (
              <div key={que} className="border-b border-border py-2.5">
                <dt className="text-sm text-outline">{que}</dt>
                <dd className={que === "Microchip" ? "font-mono" : ""}>{valor}</dd>
              </div>
            ))}
          </dl>
          <table className="mt-6 w-full text-left">
            <thead className="text-sm text-outline">
              <tr>
                <th scope="col" className="pb-2 font-normal">Registro</th>
                <th scope="col" className="pb-2 font-normal">Aplicada</th>
                <th scope="col" className="pb-2 font-normal">Próxima</th>
              </tr>
            </thead>
            <tbody>
              {p.vacunas.map((v) => (
                <tr key={v.nombre} className="border-t border-border">
                  <th scope="row" className="py-2.5 pr-2 font-medium">{v.nombre}</th>
                  <td className="font-mono text-xs whitespace-nowrap sm:text-sm">{fecha(v.aplicada)}</td>
                  <td className="font-mono text-xs whitespace-nowrap sm:text-sm">{fecha(v.proxima)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-14 w-60 border-t border-on-surface pt-2 text-sm">Firma y timbre del médico veterinario</p>
        </article>
      </section>
    </>
  );
}
