"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/data/sitio";
import { ESPECIES, type Especie } from "@/data/tipos";
import { AVISO_TRIAJE, NIVELES, signosDe, type NivelId } from "@/data/triaje";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { Opciones } from "./Opciones";

const TONO: Record<NivelId, { punto: string; texto: string; borde: string }> = {
  rojo: { punto: "bg-urgent", texto: "text-urgent", borde: "border-urgent" },
  naranja: { punto: "bg-triage-orange", texto: "text-triage-orange", borde: "border-triage-orange" },
  amarillo: { punto: "bg-triage-yellow", texto: "text-triage-yellow", borde: "border-triage-yellow" },
  verde: { punto: "bg-triage-green", texto: "text-triage-green", borde: "border-triage-green" },
};

export function Semaforo({ inicial = "perro" }: { inicial?: Especie }) {
  const [especie, setEspecie] = useState<Especie>(inicial);
  const [marcados, setMarcados] = useState<string[]>([]);

  const visibles = NIVELES.map((n) => ({ ...n, signos: signosDe(n, especie) }));
  const nivel = visibles.find((n) => n.signos.some((s) => marcados.includes(s.id)));
  const elegidos = visibles.flatMap((n) => n.signos).filter((s) => marcados.includes(s.id));
  const mensaje = `Hola NorteVet, voy con mi ${especie}. ${elegidos.map((s) => s.texto).join(". ")}.`;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-7 lg:col-span-7">
        <Opciones
          legend="¿Quién necesita ayuda?"
          name="triaje-especie"
          opciones={ESPECIES}
          valor={especie}
          onChange={(e) => {
            setEspecie(e);
            setMarcados([]);
          }}
          columnas="max-w-sm grid-cols-2"
        />
        {visibles.map((n) => (
          <fieldset key={n.id}>
            <legend className="sr-only">{n.nombre}</legend>
            <p className="flex flex-wrap items-center gap-x-3">
              <span aria-hidden="true" className={`h-3 w-3 rounded-full ${TONO[n.id].punto}`} />
              <span className={`text-lg font-bold ${TONO[n.id].texto}`}>{n.nombre}</span>
              <span className="text-on-surface-variant">{n.plazo}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {n.signos.map((s) => (
                <label
                  key={s.id}
                  className="relative flex min-h-11 items-center rounded-3xl border border-border bg-surface px-4 py-2 leading-snug font-medium transition-colors hover:bg-perro-suave has-checked:bg-on-surface has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-on-surface"
                >
                  <input
                    type="checkbox"
                    checked={marcados.includes(s.id)}
                    onChange={(e) => setMarcados((m) => (e.target.checked ? [...m, s.id] : m.filter((x) => x !== s.id)))}
                    className="absolute inset-0 h-full w-full opacity-0"
                  />
                  {s.texto}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        {nivel && (
          <a
            href="#resultado-triaje"
            className={`sticky bottom-22 z-10 flex min-h-14 items-center justify-between gap-4 rounded-md border-2 bg-surface px-4 font-semibold lg:hidden ${TONO[nivel.id].borde} ${TONO[nivel.id].texto}`}
          >
            <span>
              {nivel.nombre}: {nivel.plazo.toLowerCase()}
            </span>
            <span className="underline underline-offset-4">Qué hacer</span>
          </a>
        )}
      </div>

      <div className="lg:col-span-5">
        <div
          id="resultado-triaje"
          role="status"
          className={`rounded-lg border-2 p-6 sm:p-8 lg:sticky lg:top-28 ${
            nivel ? `${TONO[nivel.id].borde} ${nivel.id === "rojo" ? "bg-urgent-surface" : "bg-surface"}` : "border-surface bg-surface"
          }`}
        >
          {nivel ? (
            <>
              <p className={`flex items-center gap-3 font-semibold ${TONO[nivel.id].texto}`}>
                <span aria-hidden="true" className={`h-3.5 w-3.5 rounded-full ${TONO[nivel.id].punto}`} />
                {nivel.nombre}
              </p>
              <p className="titulo-l mt-2 font-display">{nivel.plazo}</p>
              <p className="mt-3 text-lg">{nivel.accion}</p>
              <div className="mt-6 grid gap-3">
                {nivel.id === "rojo" || nivel.id === "naranja" ? (
                  <>
                    <a href={`tel:${SITE.telefono}`} className={`boton ${nivel.id === "rojo" ? "boton-urgente" : "boton-primario"}`}>
                      <Phone className="h-5 w-5" aria-hidden="true" /> Llamar a urgencias
                    </a>
                    <a href={enlaceWhatsapp(mensaje)} target="_blank" rel="noreferrer" className="boton boton-linea">
                      Avisar por WhatsApp
                    </a>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/agendar?especie=${especie}&urgencia=${nivel.id}&motivo=${encodeURIComponent(elegidos.map((s) => s.texto).join(". "))}`}
                      className="boton boton-primario"
                    >
                      Agendar hora <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                    <a href={enlaceWhatsapp(mensaje)} target="_blank" rel="noreferrer" className="boton boton-linea">
                      Preguntar por WhatsApp
                    </a>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="titulo-m font-display">Marca lo que ves</p>
              <p className="mt-2 text-on-surface-variant">
                Te decimos con cuánta prisa venir. Si algo te asusta y no está en la lista, llama.
              </p>
              <a href={`tel:${SITE.telefono}`} className="boton boton-linea mt-5 w-full">
                <Phone className="h-5 w-5" aria-hidden="true" /> {SITE.telefonoVisible}
              </a>
            </>
          )}
          <p className="mt-6 border-t border-border pt-4 text-sm text-on-surface-variant">{AVISO_TRIAJE}</p>
        </div>
      </div>
    </div>
  );
}
