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
      <section className="no-imprimir tarima">
        <div className="shell grid items-center gap-10 pt-12 pb-14 lg:grid-cols-2 lg:gap-16 lg:pt-14 lg:pb-24">
          <div>
            <h1 className="titulo-xl">El carnet que no se pierde en un cajón</h1>
            <p className="mt-5 max-w-md text-lg text-on-surface-variant">
              Pruébalo con dos pacientes de ejemplo. Nada de lo que ves aquí corresponde a una mascota real.
            </p>
            <div className="mt-8 max-w-md">
              <Opciones
                legend="Paciente de ejemplo"
                name="paciente"
                opciones={ESPECIES.map((e) => ({ id: e.id, label: PACIENTES[e.id].nombre, detalle: e.label }))}
                valor={especie}
                onChange={setEspecie}
                columnas="grid-cols-2"
              />
            </div>
          </div>
          <TarjetaCarnet paciente={p} />
        </div>
      </section>

      <section className="no-imprimir shell seccion">
        <div className="rounded-lg bg-surface px-5 py-7 sm:p-10 lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="titulo-l">La ficha de {p.nombre}</h2>
            <div className="mt-7 lg:max-w-sm">
              <Opciones legend="Ver" name="vista" opciones={[...VISTAS]} valor={vista} onChange={setVista} columnas="grid-cols-3 lg:grid-cols-1" />
            </div>
          </div>
          <div className="mt-8 min-h-72 lg:col-span-7 lg:mt-0">
            <div key={vista + especie} className="aparecer">
              {vista === "historial" && (
                <ol>
                  {p.historial.map((h) => (
                    <li key={h.hace} className="border-t border-border py-5 first:border-0 first:pt-0">
                      <p className="font-mono text-sm text-outline">{fecha(-h.hace)}</p>
                      <p className="titulo-m mt-1 font-display">{h.titulo}</p>
                      <p className="text-on-surface-variant">{h.detalle}</p>
                    </li>
                  ))}
                </ol>
              )}
              {vista === "examenes" && <PanelLaboratorio paciente={p} />}
              {vista === "receta" && (
                <div>
                  <p className="font-mono text-sm text-outline">{fecha(-p.historial[0].hace)}</p>
                  <p className="titulo-l mt-1 font-display">{p.receta.nombre}</p>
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
          <div role="status" className={`rounded-lg px-5 py-8 sm:p-12 ${especie === "gato" ? "bg-gato text-on-primary" : "bg-perro"}`}>
            <p className="text-sm">Simulación del {hoy ? fechaCorta(hoy, proxima.proxima - Number(aviso)) : "…"}, 10:00</p>
            <div key={aviso + especie} className="aparecer mt-4 max-w-md rounded-lg rounded-tl-none bg-surface p-5 text-on-surface sm:p-6">
              <p className="font-semibold">{SITE.name}</p>
              <p className="mt-1.5 text-lg leading-snug sm:text-xl">
                Hola, a {p.nombre} le toca {proxima.nombre.toLowerCase()} el <span className="whitespace-nowrap">{fecha(proxima.proxima)}</span>
                {aviso === "1" ? ", mañana" : `, en ${aviso} días`}. ¿Reservamos la hora?
              </p>
              <p className="mt-2 text-right text-xs text-outline">10:00</p>
            </div>
            <Link
              href={`/agendar?especie=${especie}&motivo=${encodeURIComponent(`${proxima.nombre} de ${p.nombre}`)}`}
              className="boton mt-4 w-full max-w-md bg-primary-deep text-on-primary hover:bg-primary-hover"
            >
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
                <th scope="col" className="pb-2 font-normal">
                  Registro
                </th>
                <th scope="col" className="pb-2 font-normal">
                  Aplicada
                </th>
                <th scope="col" className="pb-2 font-normal">
                  Próxima
                </th>
              </tr>
            </thead>
            <tbody>
              {p.vacunas.map((v) => (
                <tr key={v.nombre} className="border-t border-border">
                  <th scope="row" className="py-2.5 pr-2 font-medium">
                    {v.nombre}
                  </th>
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
