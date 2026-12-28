import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Foto } from "@/components/Foto";
import { JsonLd } from "@/components/JsonLd";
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

const DESTACADOS = [
  "consulta-general",
  "consulta-felina",
  "ecografia",
  "esterilizacion-felina",
  "limpieza-dental",
  "perfil-bioquimico",
].map(servicio);

const COMPARACION = [
  ["Espera", "Todos en la misma sala", "Sala y entrada propias por especie"],
  ["Anestesia", "Solo inyectable", "Inhalatoria, con monitoreo continuo"],
  ["Radiografía", "Placa que se revela", "Digital, visible al instante"],
  ["Exámenes", "Se envían a otro laboratorio", "Se procesan aquí en unos 15 minutos"],
] as const;

/** Fondo de las iniciales: alterna los colores del hospital. */
const RETRATO = ["bg-perro", "bg-gato-noche text-on-primary", "bg-primary-deep text-perro", "bg-surface-alt text-primary"];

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

      {/* Portada: dos puertas. Perros en amarillo, gatos en azul, como en el edificio. */}
      <section>
        <div className="shell pt-8 pb-9 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:pt-10 lg:pb-10">
          <div>
            <h1 className="titulo-xl max-w-[19ch]">El hospital de tu perro y tu gato, abierto a toda hora</h1>
            <p className="mt-5 max-w-xl text-lg text-on-surface-variant lg:text-xl">
              Urgencias, medicina felina, cirugía y laboratorio propio en {SITE.ciudad}.
            </p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:flex-col">
            <Link href="/urgencias" className="boton boton-urgente min-h-14 px-7 text-lg">
              <Phone className="h-5 w-5" aria-hidden="true" /> Tengo una urgencia
            </Link>
            <Link href="/agendar" className="boton boton-primario min-h-14 px-7 text-lg">
              Agendar hora
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <Link href="/especialidades?especie=perro" className="group relative h-64 overflow-hidden bg-perro sm:h-[27rem] lg:h-[clamp(22rem,100dvh-26rem,40rem)]">
            <span className="absolute inset-y-0 right-0 w-full mask-l-from-75% acercar transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:w-[70%]">
              <Foto nombre="estudio-perro" alt="Perro blanco y negro sonriendo sobre un fondo amarillo" sizes="50vw" posicion="50% 22%" portada />
            </span>
            <Puerta titulo="Perros" texto="Consultas, vacunas y cirugía" clase="left-0 lg:left-[calc(max(1.25rem,(100vw-1320px)/2)-2rem)]" />
          </Link>
          <Link href="/especialidades?especie=gato" className="group relative h-64 overflow-hidden bg-gato sm:h-[27rem] lg:h-[clamp(22rem,100dvh-26rem,40rem)]">
            <span className="absolute inset-y-0 left-0 w-full mask-r-from-80% acercar transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:w-[76%]">
              <Foto nombre="estudio-gato" alt="Gato atigrado mirando hacia arriba contra un fondo azul" sizes="50vw" posicion="50% 35%" portada />
            </span>
            <Puerta titulo="Gatos" texto="Más tiempo y sala sin perros" clase="right-0 lg:right-[calc(max(1.25rem,(100vw-1320px)/2)-2rem)]" />
          </Link>
        </div>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-2xl">Todo se resuelve en el mismo lugar</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <div className="flex min-h-72 flex-col justify-between rounded-lg bg-primary-deep p-7 text-on-deep sm:p-9 lg:col-span-5 lg:row-span-2">
            <h3 className="font-display text-[clamp(6rem,13vw,12rem)] leading-[0.8] font-extrabold tracking-[-0.035em] text-perro">24/7</h3>
            <p className="mt-10 max-w-[18ch] text-2xl leading-tight font-bold sm:text-3xl">Equipo de turno también en festivos</p>
          </div>
          <div className="grid overflow-hidden rounded-lg bg-surface-alt sm:grid-cols-2 lg:col-span-7">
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
            <Foto nombre="pabellon" alt="Manos con guantes pasando una tijera quirúrgica" sizes="(min-width: 1024px) 440px, 100vw" />
            <div className="relative w-full bg-linear-to-t from-primary-deep via-primary-deep/85 to-transparent p-7 pt-24 sm:p-9 sm:pt-24">
              <h3 className="titulo-m">Pabellón propio</h3>
              <p className="mt-1 text-lg">Anestesia inhalatoria y monitoreo continuo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell grid gap-10 pb-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-12 lg:gap-16">
        <div className="relative hidden overflow-hidden rounded-lg bg-perro lg:col-span-4 lg:block">
          <Foto nombre="estudio-gato-ocre" alt="Gato naranja sentado sobre un fondo amarillo" sizes="420px" posicion="22% 50%" />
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
                  className="group -mx-4 grid grid-cols-[1fr_auto] items-center gap-x-6 rounded-md px-4 py-4 transition-colors hover:bg-perro sm:grid-cols-[1fr_auto_2.75rem]"
                >
                  <span>
                    <span className="titulo-m block">{s.nombre}</span>
                    <span className="block text-on-surface-variant group-hover:text-on-surface">
                      {s.resumen} {duracion(s.duracionMin)}.
                    </span>
                  </span>
                  <span className="titulo-m">
                    <span className="sr-only">Desde </span>
                    {formatoClp(s.desde)}
                  </span>
                  <span aria-hidden="true" className="hidden h-11 w-11 items-center justify-center rounded-full bg-surface-alt transition-colors group-hover:bg-on-surface group-hover:text-on-primary sm:flex">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                  <span className="sr-only">Agendar</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/especialidades" className="boton boton-linea mt-6">
            Ver todas las atenciones
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gato-noche text-on-primary">
        <div className="absolute inset-y-0 right-0 hidden w-[58%] mask-l-from-55% lg:block">
          <Foto nombre="estudio-gato-cielo" alt="" sizes="58vw" posicion="50% 100%" className="brightness-[.84]" />
        </div>
        <div className="shell relative pt-[clamp(4.5rem,9vw,8rem)] lg:flex lg:min-h-[44rem] lg:items-center lg:py-20">
          <div className="max-w-2xl">
            <h2 className="titulo-xl">Un gato asustado no se puede examinar bien</h2>
            <p className="mt-6 max-w-xl text-xl">
              Nuestro protocolo Cat-Friendly parte por no apurarlo: entrada propia, luz baja, feromonas y un examen que puede
              empezar dentro del transportador.
            </p>
            <Link href="/agendar?servicio=consulta-felina&especie=gato" className="boton mt-8 min-h-14 bg-perro px-7 text-lg text-on-surface hover:bg-surface">
              Agendar consulta felina
            </Link>
          </div>
        </div>
        <div className="relative mt-4 h-96 mask-t-from-70% lg:hidden">
          <Foto nombre="estudio-gato-cielo" alt="" sizes="100vw" posicion="50% 100%" className="brightness-[.84]" />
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
                <th scope="col" className="titulo-m rounded-t-md bg-surface-alt px-5 pt-4 pb-3">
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
                  <td className="border-t border-surface bg-surface-alt px-5 py-4 font-semibold">{aqui}</td>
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

      <section className="bg-perro">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">Un año de controles sin sorpresas</h2>
          <p className="mt-4 mb-10 max-w-xl text-lg">Elige especie y etapa. Comparamos el plan con lo que pagarías por separado.</p>
          <SelectorPlan />
        </div>
      </section>

      <section className="shell seccion">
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
      </section>

      <section className="shell pb-[clamp(4.5rem,9vw,8rem)]">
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
                className={`flex aspect-[5/4] items-end rounded-lg p-4 font-display text-7xl sm:p-6 sm:text-8xl leading-[0.75] font-extrabold tracking-[-0.06em] lg:aspect-[4/5] ${RETRATO[i]}`}
              >
                {p.iniciales}
              </span>
              <span className="titulo-m mt-5 block">{p.nombre}</span>
              <span className="block font-semibold text-primary">{p.area}</span>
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
                <blockquote className={`font-display font-bold text-balance ${i === 0 ? "text-3xl leading-[1.12] tracking-[-0.03em] lg:text-5xl" : "text-xl leading-snug tracking-tight"}`}>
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

      <section className="grid bg-perro lg:grid-cols-[1fr_2fr]">
        <div className="relative aspect-[7/10] overflow-hidden">
          <Foto nombre="estudio-perro-sentado" alt="Perro blanco y negro sentado, con la cabeza ladeada" sizes="(min-width: 1024px) 34vw, 100vw" posicion="50% 100%" />
        </div>
        <div className="mx-auto w-full max-w-xl px-5 py-14 lg:mx-0 lg:ml-24 lg:self-center lg:px-0">
          <h2 className="titulo-l">Te esperamos en {SITE.sector}</h2>
          <dl className="mt-7">
            {HORARIOS.map((h) => (
              <div key={h.dias} className="flex justify-between gap-6 border-t border-on-surface/25 py-4 text-lg">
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

function Puerta({ titulo, texto, clase }: { titulo: string; texto: string; clase: string }) {
  return (
    <span className={`absolute bottom-0 max-w-full p-3 sm:p-6 lg:p-8 ${clase}`}>
      <span className="flex items-center gap-3 rounded-full bg-surface py-2 pr-2 pl-5 text-on-surface sm:gap-5 sm:pl-7">
        <span>
          <span className="block font-display text-xl leading-tight font-extrabold tracking-tight sm:text-2xl">{titulo}</span>
          <span className="hidden text-on-surface-variant sm:block">{texto}</span>
        </span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-on-surface text-on-primary sm:h-12 sm:w-12">
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}
