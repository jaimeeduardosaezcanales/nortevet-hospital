"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { CATEGORIAS, SERVICIOS, type CategoriaId, type Servicio } from "@/data/servicios";
import { ESPECIES, esEspecie, type Especie } from "@/data/tipos";
import { duracion, formatoClp } from "@/lib/formato";

const plano = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Lee la dirección (?especie=gato) antes de dibujar el catálogo. */
export function CatalogoDesdeUrl() {
  const especie = useSearchParams().get("especie");
  return <Catalogo inicial={esEspecie(especie) ? especie : "todas"} />;
}

export function Catalogo({ inicial = "todas" }: { inicial?: Especie | "todas" }) {
  const [texto, setTexto] = useState("");
  const [especie, setEspecie] = useState<Especie | "todas">(inicial);
  const [categoria, setCategoria] = useState<CategoriaId | "todas">("todas");

  const palabras = plano(texto).split(/\s+/).filter(Boolean);
  const coinciden = SERVICIOS.filter((s) => {
    const contenido = plano([s.nombre, s.resumen, ...s.incluye, CATEGORIAS.find((c) => c.id === s.categoria)!.label].join(" "));
    return (especie === "todas" || s.especies.includes(especie)) && palabras.every((p) => contenido.includes(p));
  });
  const visibles = coinciden.filter((s) => categoria === "todas" || s.categoria === categoria);

  function limpiar() {
    setTexto("");
    setEspecie("todas");
    setCategoria("todas");
  }

  const grupos = CATEGORIAS.map((c) => ({ ...c, servicios: visibles.filter((s) => s.categoria === c.id) })).filter((g) => g.servicios.length);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_16rem]">
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor="buscar" className="mb-1.5 block font-semibold">
            Buscar atención
          </label>
          <div className="relative">
            <Search className="absolute top-3.5 left-3.5 h-5 w-5 text-outline" aria-hidden="true" />
            <input
              id="buscar"
              type="search"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Vacuna, ecografía, dientes"
              className="campo pl-11"
            />
          </div>
        </div>
        <div>
          <label htmlFor="filtro-especie" className="mb-1.5 block font-semibold">
            Especie
          </label>
          <select id="filtro-especie" value={especie} onChange={(e) => setEspecie(e.target.value as Especie | "todas")} className="campo">
            <option value="todas">Perros y gatos</option>
            {ESPECIES.map((e) => (
              <option key={e.id} value={e.id}>
                {e.label}
              </option>
            ))}
          </select>
        </div>
        {/* En celular, un desplegable; en escritorio, todas las especialidades a la vista. */}
        <div className="lg:hidden">
          <label htmlFor="filtro-categoria" className="mb-1.5 block font-semibold">
            Especialidad
          </label>
          <select id="filtro-categoria" value={categoria} onChange={(e) => setCategoria(e.target.value as CategoriaId | "todas")} className="campo">
            <option value="todas">Todas</option>
            {CATEGORIAS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <ul aria-label="Especialidad" className="mt-5 hidden flex-wrap gap-1.5 lg:flex">
        {[{ id: "todas" as const, label: "Todas" }, ...CATEGORIAS].map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={categoria === c.id}
              onClick={() => setCategoria(c.id)}
              className="min-h-11 rounded-full bg-surface px-3.5 text-[0.95rem] font-medium transition-colors hover:bg-surface-alt aria-pressed:bg-primary aria-pressed:text-on-primary"
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>

      <p role="status" className="mt-8 mb-4 text-on-surface-variant">
        {visibles.length === 1 ? "1 atención" : `${visibles.length} atenciones`}
      </p>
      {grupos.length === 0 && (
        <div className="rounded-lg bg-surface p-7 sm:p-10">
          <p className="titulo-m font-display">No encontramos esa atención</p>
          <p className="mt-2 text-on-surface-variant">Prueba con otra palabra o escríbenos y te orientamos.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={limpiar} className="boton boton-primario">
              Quitar filtros
            </button>
            <Link href="/contacto" className="boton boton-linea">
              Preguntar
            </Link>
          </div>
        </div>
      )}
      <div className="space-y-4">
        {grupos.map((g) => (
          <section key={g.id} className="rounded-lg bg-surface px-5 py-7 sm:p-9 lg:grid lg:grid-cols-12 lg:gap-12">
            <h2 className="titulo-l lg:col-span-4">
              <span className="lg:sticky lg:top-32 lg:block">{g.label}</span>
            </h2>
            <div className="divide-y divide-border lg:col-span-8">
              {g.servicios.map((s) => (
                <Ficha key={s.id} s={s} especie={especie} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function Ficha({ s, especie }: { s: Servicio; especie: Especie | "todas" }) {
  const sufijo = especie === "todas" ? (s.especies.length === 1 ? `&especie=${s.especies[0]}` : "") : `&especie=${especie}`;
  const accion = {
    agenda: { href: `/agendar?servicio=${s.id}${sufijo}`, texto: "Agendar esta atención" },
    directo: { href: "/urgencias#aviso", texto: "Avisar que voy" },
    indicacion: {
      href: `/agendar?servicio=consulta-general${sufijo}&motivo=${encodeURIComponent(`Evaluación para ${s.nombre.toLowerCase()}`)}`,
      texto: "Pedir evaluación previa",
    },
  }[s.modo];

  return (
    <article id={s.id} className="py-6 lg:first:pt-1 lg:last:pb-0">
      <div className="grid gap-x-10 gap-y-5 sm:grid-cols-[1fr_auto]">
        <div>
          <h3 className="titulo-m">{s.nombre}</h3>
          <p className="mt-1.5 text-on-surface-variant">{s.resumen}</p>
          <p className="mt-2 text-sm text-outline">
            {s.especies.length === 2 ? "Perros y gatos" : s.especies[0] === "gato" ? "Solo gatos" : "Solo perros"}
            {s.duracionMin !== null && `, ${duracion(s.duracionMin)}`}
          </p>
        </div>
        <div className="flex items-center justify-between gap-6 sm:w-56 sm:flex-col sm:items-stretch sm:justify-start sm:gap-3">
          <p className="sm:text-right">
            <span className="text-sm text-outline">Desde </span>
            <span className="titulo-m font-display">{formatoClp(s.desde)}</span>
          </p>
          <Link href={accion.href} className={`boton px-3 ${s.modo === "directo" ? "boton-urgente" : "boton-linea"}`}>
            {accion.texto}
            <span className="sr-only">: {s.nombre}</span>
          </Link>
        </div>
      </div>
      <details className="group mt-2">
        <summary className="inline-flex min-h-11 list-none items-center gap-2 font-semibold text-primary [&::-webkit-details-marker]:hidden">
          Qué incluye y cómo prepararse
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="grid gap-6 pt-2 pb-2 sm:grid-cols-2">
          <ul className="list-disc space-y-1 pl-5 marker:text-primary">
            {s.incluye.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p>
            <span className="font-semibold">Antes de venir. </span>
            {s.preparacion}
          </p>
        </div>
      </details>
    </article>
  );
}
