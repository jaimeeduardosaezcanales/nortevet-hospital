"use client";

import { useState } from "react";
import { Foto } from "@/components/Foto";
import { PACIENTES, type PacienteDemo } from "@/data/pacientes-demo";
import { ESPECIES, type Especie } from "@/data/tipos";
import { fechaCorta } from "@/lib/formato";
import { useHoy } from "@/lib/useHoy";
import { Opciones } from "./Opciones";

/** Un refuerzo a menos de 30 días se avisa. */
const PRONTO = 30;

export function Carnet() {
  const [especie, setEspecie] = useState<Especie>("perro");
  return (
    <div>
      <Opciones legend="Ver carnet de" name="carnet-especie" opciones={ESPECIES} valor={especie} onChange={setEspecie} columnas="grid-cols-2" />
      <div className="mt-5">
        <TarjetaCarnet paciente={PACIENTES[especie]} />
      </div>
    </div>
  );
}

export function TarjetaCarnet({ paciente }: { paciente: PacienteDemo }) {
  const hoy = useHoy();
  return (
    <article key={paciente.especie} className="aparecer overflow-hidden rounded-lg border border-border bg-surface">
      <div className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[11rem_1fr]">
        <div className="relative min-h-40 sm:min-h-48">
          <Foto nombre={paciente.foto} alt={paciente.alt} sizes="180px" />
        </div>
        <div className="flex flex-col justify-center bg-primary-deep p-5 text-on-deep sm:p-6">
          <p className="titulo-l font-display font-medium">{paciente.nombre}</p>
          <p className="mt-1 text-on-deep-variant">{paciente.ficha}</p>
          <p className="mt-3 text-sm">
            Microchip <span className="font-mono whitespace-nowrap">{paciente.microchip}</span>
          </p>
        </div>
      </div>
      <ul className="px-5 sm:px-6">
        {paciente.vacunas.map((v) => (
          <li key={v.nombre} className="flex items-center justify-between gap-4 border-b border-border py-4 last:border-0">
            <span>
              <span className="font-semibold">{v.nombre}</span>
              <span className="block text-sm text-outline">Próxima: {hoy ? fechaCorta(hoy, v.proxima) : "…"}</span>
            </span>
            <span
              className={`shrink-0 rounded-sm px-2.5 py-1 text-sm font-semibold ${
                v.proxima <= PRONTO ? "bg-accent text-on-primary" : "bg-surface-alt text-primary"
              }`}
            >
              {v.proxima <= PRONTO ? `Faltan ${v.proxima} días` : "Al día"}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
