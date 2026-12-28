import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Foto } from "@/components/Foto";
import { JsonLd } from "@/components/JsonLd";
import { Animales } from "@/components/piezas/Animales";
import { Carnet } from "@/components/piezas/Carnet";
import { PanelLaboratorio } from "@/components/piezas/PanelLaboratorio";
import { PlanoSalas } from "@/components/piezas/PlanoSalas";
import { SelectorPlan } from "@/components/piezas/SelectorPlan";
import { Semaforo } from "@/components/piezas/Semaforo";
import { Preguntas } from "@/components/Preguntas";
import { EQUIPO } from "@/data/equipo";
import { EXPERIENCIAS } from "@/data/experiencias";
import { FAQ } from "@/data/faq";
import { HORARIOS } from "@/data/horarios";
import { PACIENTES } from "@/data/pacientes-demo";
import { servicio } from "@/data/servicios";
import { SITE } from "@/data/sitio";
import { duracion, formatoClp } from "@/lib/formato";
import { hospitalJsonLd, meta } from "@/lib/seo";

const TITULO = `${SITE.name}, hospital veterinario 24/7 en ${SITE.ciudad}`;

export const metadata: Metadata = { ...meta("/", TITULO, SITE.description), title: { absolute: TITULO } };

const DESTACADOS = ["consulta-general", "consulta-felina", "ecografia", "esterilizacion-felina", "limpieza-dental", "perfil-bioquimico"].map(
  servicio
);

const COMPARACION = [
  ["Espera", "Todos en la misma sala", "Sala y entrada propias por especie"],
  ["Anestesia", "Solo inyectable", "Inhalatoria, con monitoreo continuo"],
  ["Radiografía", "Placa que se revela", "Digital, visible al instante"],
  ["Exámenes", "Se envían a otro laboratorio", "Se procesan aquí en unos 15 minutos"],
] as const;

const DATOS = [
  ["24/7", "También en festivos"],
  ["15 minutos", "Exámenes de sangre"],
  ["Dos entradas", "Perros y gatos aparte"],
] as const;

/** Fondo de las iniciales: el degradado de la portada, en cuatro pasos. */
const RETRATO = ["bg-primary-deep text-on-primary", "bg-gato text-on-primary", "bg-medio text-on-primary", "bg-perro"];

export default function Inicio() {
  return (
    <>
      <JsonLd datos={hospitalJsonLd()} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      {/* Portada: la palabra gigante es decorativa; el título de la página es el h1. */}
      <section className="estudio">
        <div className="shell">
          <div className="palabra" aria-hidden="true">
            <span>VETERINARIA</span>
          </div>
        </div>
        <Animales />
        <div className="shell relative pt-12 pb-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:items-end lg:justify-between lg:pt-0">
          <div className="max-w-[27rem]">
            <h1 className="text-[1.95rem] leading-[1.08] tracking-[-0.035em] sm:text-4xl">El hospital de tu perro y tu gato, abierto a toda hora</h1>
            <p className="mt-3 text-on-surface-variant sm:text-lg">Urgencias, medicina felina, cirugía y laboratorio propio en {SITE.ciudad}.</p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <Link href="/urgencias" className="boton boton-urgente min-h-13 whitespace-nowrap">
                <Phone className="h-5 w-5" aria-hidden="true" /> Tengo una urgencia
              </Link>
              <Link href="/agendar" className="boton boton-primario min-h-13 whitespace-nowrap">
                Agendar hora
              </Link>
            </div>
          </div>
          <Datos clase="hidden xl:flex" />
        </div>
      </section>
      <div className="shell pt-10 xl:hidden">
        <Datos clase="flex justify-between" />
      </div>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-2xl">Todo se resuelve en el mismo lugar</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <div className="flex min-h-72 flex-col justify-between rounded-lg bg-primary-deep p-7 text-on-deep sm:p-9 lg:col-span-5 lg:row-span-2">
            <h3 className="font-display text-[clamp(6rem,13vw,12rem)] leading-[0.8] font-semibold tracking-[-0.05em] text-perro">24/7</h3>
            <p className="mt-10 max-w-[18ch] text-2xl leading-tight font-medium sm:text-3xl">Equipo de turno también en festivos</p>
          </div>
          <div className="grid overflow-hidden rounded-lg bg-surface sm:grid-cols-2 lg:col-span-7">
            <div className="p-7 sm:p-9">
              <h3 className="titulo-l">15 minutos</h3>
              <p className="mt-3 text-lg">Hemograma y bioquímica en laboratorio propio</p>
            </div>
            <div className="relative min-h-56">
              <Foto nombre="laboratorio" alt="Mano con guante ajustando un microscopio" sizes="(min-width: 1024px) 380px, 100vw" />
            </div>
          </div>
          <div className="rounded-lg bg-perro p-7 sm:p-9 lg:col-span-3">
            <h3 className="titulo-m">Por escrito</h3>
            <p className="mt-3 text-lg">Presupuesto antes de cada procedimiento</p>
          </div>
          <div className="relative flex min-h-64 items-end overflow-hidden rounded-lg bg-primary-deep text-on-deep lg:col-span-4">
            <Foto
              nombre="pabellon"
              alt="Manos con guantes pasando una tijera quirúrgica"
              sizes="(min-width: 1024px) 440px, 100vw"
              className="grayscale"
            />
            <div className="relative w-full bg-linear-to-t from-primary-deep via-primary-deep/85 to-transparent p-7 pt-24 sm:p-9 sm:pt-24">
              <h3 className="titulo-m">Pabellón propio</h3>
              <p className="mt-1 text-lg">Anestesia inhalatoria y monitoreo continuo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell grid gap-10 pb-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-12 lg:gap-16">
        <div className="relative hidden overflow-hidden rounded-lg lg:col-span-4 lg:block">
          <Foto
            nombre="perro-caricia"
            alt="Golden retriever recibiendo una caricia"
            sizes="(min-width: 1024px) 760px, 1px"
            posicion="54% 50%"
          />
        </div>
        <div className="lg:col-span-8">
          <h2 className="titulo-l">Los valores, antes de venir</h2>
          <p className="mt-4 max-w-xl text-lg text-on-surface-variant">
            Son precios desde. Si tu mascota necesita algo más, te entregamos el presupuesto por escrito.
          </p>
          <ul className="mt-8">
            {DESTACADOS.map((s) => (
              <li key={s.id} className="border-t border-border">
                <Link
                  href={`/agendar?servicio=${s.id}`}
                  className="group -mx-4 grid grid-cols-[1fr_auto] items-center gap-x-6 rounded-md px-4 py-4 transition-colors hover:bg-surface sm:grid-cols-[1fr_auto_2.75rem]"
                >
                  <span>
                    <span className="titulo-m block">{s.nombre}</span>
                    <span className="block text-on-surface-variant">
                      {s.resumen} {duracion(s.duracionMin)}.
                    </span>
                  </span>
                  <span className="titulo-m">
                    <span className="sr-only">Desde </span>
                    {formatoClp(s.desde)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-11 w-11 items-center justify-center rounded-full bg-surface transition-colors group-hover:bg-on-surface group-hover:text-on-primary sm:flex"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                  <span className="sr-only">Agendar</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
            <Link href="/especialidades?especie=perro" className="boton boton-linea px-3 sm:px-6">
              Todo para perros
            </Link>
            <Link href="/especialidades?especie=gato" className="boton boton-linea px-3 sm:px-6">
              Todo para gatos
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface">
        <div className="relative h-80 sm:h-[28rem] lg:absolute lg:inset-0 lg:h-auto">
          <Foto nombre="gato-perfil" alt="Perfil de un gato atigrado, muy de cerca" sizes="100vw" posicion="100% 40%" />
          <span aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-r from-bg from-25% to-transparent to-62% lg:block" />
        </div>
        <div className="shell relative py-14 lg:flex lg:min-h-[42rem] lg:items-center">
          <div className="max-w-xl">
            <h2 className="titulo-l">Un gato asustado no se puede examinar bien</h2>
            <p className="mt-5 max-w-lg text-lg text-on-surface-variant">
              Nuestro protocolo Cat-Friendly parte por no apurarlo: entrada propia, luz baja, feromonas y un examen que puede empezar dentro del
              transportador.
            </p>
            <Link href="/agendar?servicio=consulta-felina&especie=gato" className="boton boton-primario mt-7">
              Agendar consulta felina
            </Link>
          </div>
        </div>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-3xl">Un edificio pensado para que nadie se estrese</h2>
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <PlanoSalas />
          </div>
          <table className="w-full text-left lg:col-span-5">
            <caption className="sr-only">Comparación entre una atención básica y NorteVet</caption>
            <thead>
              <tr className="align-bottom">
                <th scope="col" className="pr-4 pb-3 font-semibold text-on-surface-variant">
                  Atención básica
                </th>
                <th scope="col" className="titulo-m rounded-t-md bg-surface px-5 pt-4 pb-3">
                  NorteVet
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARACION.map(([que, basica, aqui]) => (
                <tr key={que} className="align-top">
                  <td className="border-t border-border py-4 pr-4 text-on-surface-variant">
                    <span className="block font-bold text-on-surface">{que}</span>
                    {basica}
                  </td>
                  <td className="border-t border-border bg-surface px-5 py-4 font-semibold">{aqui}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">¿Es urgente o puede esperar?</h2>
          <p className="mt-4 mb-10 max-w-xl text-lg text-on-surface-variant">Marca lo que ves y te decimos con cuánta prisa venir.</p>
          <Semaforo />
        </div>
      </section>

      <section>
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">Un año de controles sin sorpresas</h2>
          <p className="mt-4 mb-10 max-w-xl text-lg text-on-surface-variant">
            Elige especie y etapa. Comparamos el plan con lo que pagarías por separado.
          </p>
          <SelectorPlan />
        </div>
      </section>

      <section className="bg-surface">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">Su historia clínica, en tu teléfono</h2>
          <p className="mt-4 max-w-xl text-lg text-on-surface-variant">
            Vacunas, recetas y exámenes en un solo carnet, con aviso antes de cada refuerzo.
          </p>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <Carnet />
            <div>
              <PanelLaboratorio paciente={PACIENTES.perro} />
              <Link href="/carnet-digital" className="boton boton-linea mt-7">
                Probar el carnet completo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell seccion">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="titulo-l max-w-xl">Quién va a atender a tu mascota</h2>
          <Link href="/equipo" className="boton boton-linea">
            Conocer al equipo
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {EQUIPO.slice(0, 4).map((p, i) => (
            <li key={p.id}>
              <span
                aria-hidden="true"
                className={`flex aspect-[5/4] items-end rounded-lg p-4 font-display text-7xl sm:p-6 sm:text-8xl leading-[0.75] font-semibold tracking-[-0.06em] lg:aspect-[4/5] ${RETRATO[i]}`}
              >
                {p.iniciales}
              </span>
              <span className="titulo-m mt-5 block">{p.nombre}</span>
              <span className="block font-medium">{p.area}</span>
              <span className="mt-2 block text-on-surface-variant">{p.enfoque}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion">
          <h2 className="titulo-l">Así se vive una visita</h2>
          <p className="mt-3 text-on-surface-variant">Relatos ilustrativos, escritos para esta demostración.</p>
          <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
            {EXPERIENCIAS.map((e, i) => (
              <figure key={e.quien} className={i === 0 ? "lg:row-span-2" : ""}>
                <blockquote
                  className={`font-display font-medium text-balance ${i === 0 ? "text-3xl leading-[1.12] tracking-[-0.03em] lg:text-5xl" : "text-xl leading-snug tracking-tight"}`}
                >
                  {e.texto}
                </blockquote>
                <figcaption className="mt-4 text-on-surface-variant">
                  {e.quien}. {e.paciente}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="shell seccion max-w-4xl">
        <h2 className="titulo-l mb-8">Antes de que preguntes</h2>
        <Preguntas />
      </section>

      <section className="grid bg-surface lg:grid-cols-[1.25fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[38rem]">
          <Foto
            nombre="perro-gato-casa"
            alt="Gato echado en el piso junto a un perro sentado"
            sizes="(min-width: 1024px) 56vw, 100vw"
            posicion="70% 50%"
          />
        </div>
        <div className="mx-auto w-full max-w-xl px-5 py-14 lg:mx-0 lg:w-auto lg:max-w-none lg:self-center lg:pr-[max(1.25rem,calc((100vw-1320px)/2))] lg:pl-20">
          <h2 className="titulo-l">Te esperamos en {SITE.sector}</h2>
          <dl className="mt-7">
            {HORARIOS.map((h) => (
              <div key={h.dias} className="flex justify-between gap-6 border-t border-border py-4 text-lg">
                <dt>
                  <span className="font-bold">{h.dias}</span>
                  <span className="block text-base">{h.detalle}</span>
                </dt>
                <dd className="shrink-0 font-bold">{h.horas}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/agendar" className="boton boton-primario">
              Agendar hora
            </Link>
            <Link href="/contacto" className="boton boton-linea">
              Cómo llegar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Datos({ clase }: { clase: string }) {
  return (
    <ul className={clase}>
      {DATOS.map(([dato, detalle]) => (
        <li key={dato} className="border-l border-border-strong/50 px-3 first:border-0 first:pl-0 last:pr-0 sm:px-7">
          <span className="block text-lg leading-tight font-semibold tracking-tight sm:text-2xl">{dato}</span>
          <span className="mt-1 block text-sm leading-snug text-on-surface-variant sm:text-base">{detalle}</span>
        </li>
      ))}
    </ul>
  );
}
