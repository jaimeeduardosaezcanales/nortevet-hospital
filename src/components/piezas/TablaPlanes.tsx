"use client";

import { useState } from "react";
import { PLANES } from "@/data/planes";
import { SERVICIOS } from "@/data/servicios";
import { ESPECIES, ETAPAS, type Especie } from "@/data/tipos";
import { formatoClp } from "@/lib/formato";
import { Opciones } from "./Opciones";

/** Cuántas veces entra cada prestación en 12 meses, etapa por etapa. */
export function TablaPlanes() {
  const [especie, setEspecie] = useState<Especie>("perro");
  const planes = PLANES[especie];
  const cantidad = (id: string, etapa: keyof typeof planes) => planes[etapa].prestaciones.find((p) => p.servicioId === id)?.cantidad;
  const filas = SERVICIOS.filter((s) => ETAPAS.some((e) => cantidad(s.id, e.id)));

  return (
    <div>
      <Opciones legend="Comparar planes de" name="tabla-especie" opciones={ESPECIES} valor={especie} onChange={setEspecie} columnas="max-w-sm grid-cols-2" />
      <table className="mt-6 w-full table-fixed text-left">
        <caption className="sr-only">Prestaciones incluidas en 12 meses para {especie}</caption>
        <colgroup>
          <col className="w-[43%] sm:w-1/2" />
        </colgroup>
        <thead>
          <tr className="border-b border-border-strong align-bottom">
            <td />
            {ETAPAS.map((e) => (
              <th key={e.id} scope="col" className="pb-3 text-center text-sm font-semibold sm:text-base">
                {e.label(especie)}
                <span className="block text-xs font-normal text-on-surface-variant tabular-nums sm:text-sm">{formatoClp(planes[e.id].mensual)}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((s) => (
            <tr key={s.id} className="border-b border-border">
              <th scope="row" className="py-3.5 pr-3 leading-snug font-medium">
                {s.nombre}
              </th>
              {ETAPAS.map((e) => {
                const n = cantidad(s.id, e.id);
                return (
                  <td key={e.id} className={`text-center tabular-nums ${n ? "text-lg font-semibold text-primary" : "text-outline"}`}>
                    {n ?? <span aria-label="No incluido">–</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
