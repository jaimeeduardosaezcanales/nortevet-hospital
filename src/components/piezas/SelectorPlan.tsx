"use client";

import Link from "next/link";
import { useState } from "react";
import { calcularPlan } from "@/data/planes";
import { ESPECIES, ETAPAS, type Especie, type Etapa } from "@/data/tipos";
import { formatoClp } from "@/lib/formato";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { Opciones } from "./Opciones";

export function SelectorPlan({ completo = false }: { completo?: boolean }) {
  const [especie, setEspecie] = useState<Especie>("perro");
  const [etapa, setEtapa] = useState<Etapa>("adulto");
  const plan = calcularPlan(especie, etapa);
  const nombreEtapa = ETAPAS.find((e) => e.id === etapa)!.label(especie).toLowerCase();
  const proporcion = Math.round((plan.anual / plan.suelto) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-6 lg:col-span-5">
        <Opciones legend="Especie" name="plan-especie" opciones={ESPECIES} valor={especie} onChange={setEspecie} columnas="grid-cols-2" />
        <Opciones
          legend="Etapa"
          name="plan-etapa"
          opciones={ETAPAS.map((e) => ({ id: e.id, label: e.label(especie), detalle: e.rango }))}
          valor={etapa}
          onChange={setEtapa}
          columnas="grid-cols-3"
        />
        <div aria-live="polite" className="border-t border-border pt-6">
          <p className="text-on-surface-variant">
            Plan {especie} {nombreEtapa}
          </p>
          <p className="mt-1">
            <span className="titulo-xl font-display font-medium">{formatoClp(plan.mensual)}</span>
            <span className="text-on-surface-variant"> al mes</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={enlaceWhatsapp(`Hola NorteVet, quiero contratar el plan ${especie} ${nombreEtapa} de ${formatoClp(plan.mensual)} al mes.`)}
              target="_blank"
              rel="noreferrer"
              className="boton boton-primario"
            >
              Contratar por WhatsApp
            </a>
            <Link
              href={completo ? `/agendar?servicio=${plan.detalle[0].servicioId}&especie=${especie}&etapa=${etapa}` : "/planes"}
              className="boton boton-linea"
            >
              {completo ? "Agendar primer control" : "Ver qué incluye"}
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
        <h3 className="titulo-m">Lo que cubre en 12 meses</h3>
        <ul className="mt-4">
          {plan.detalle.map((d) => (
            <li key={d.servicioId} className="flex items-baseline justify-between gap-4 border-t border-border py-3">
              <span>
                {d.nombre} <span className="font-mono text-sm text-outline">× {d.cantidad}</span>
              </span>
              <span className="shrink-0 tabular-nums text-on-surface-variant">{formatoClp(d.subtotal)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-4">
          <Barra etiqueta="Por separado" valor={plan.suelto} ancho={100} clase="bg-border-strong" />
          <Barra etiqueta="Con el plan" valor={plan.anual} ancho={proporcion} clase="bg-primary" />
        </div>
        <p className="mt-6 text-lg">
          {plan.ahorro > 0 ? (
            <>
              Ahorras <strong className="text-primary">{formatoClp(plan.ahorro)}</strong> al año.
            </>
          ) : (
            "Este plan no ahorra dinero: reparte el gasto en cuotas iguales."
          )}
        </p>
      </div>
    </div>
  );
}

function Barra({ etiqueta, valor, ancho, clase }: { etiqueta: string; valor: number; ancho: number; clase: string }) {
  return (
    <div>
      <p className="flex justify-between gap-4 text-sm">
        <span>{etiqueta}</span>
        <span className="font-semibold tabular-nums">{formatoClp(valor)}</span>
      </p>
      <span aria-hidden="true" className="mt-1.5 block h-3 bg-surface-alt">
        <span className={`block h-full transition-[width] duration-300 ${clase}`} style={{ width: `${ancho}%` }} />
      </span>
    </div>
  );
}
