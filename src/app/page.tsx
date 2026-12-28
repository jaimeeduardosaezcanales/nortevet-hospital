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
import { mensualDesde } from "@/data/planes";
import { servicio } from "@/data/servicios";
import { SITE } from "@/data/sitio";
import { duracion, formatoClp } from "@/lib/formato";
import { hospitalJsonLd, meta } from "@/lib/seo";

const TITULO = `${SITE.name}, hospital veterinario 24/7 en ${SITE.ciudad}`;

export const metadata: Metadata = { ...meta("/", TITULO, SITE.description), title: { absolute: TITULO } };

const DIFERENCIAS = [
  ["24/7", "Equipo de turno también en festivos"],
  ["15 min", "Hemograma y bioquímica en laboratorio propio"],
  ["2 entradas", "Perros y gatos nunca se cruzan"],
  ["Por escrito", "Presupuesto antes de cada procedimiento"],
] as const;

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

      {/* Portada: el titular entra en la pared vacía de la foto. */}
      <section className="relative overflow-hidden">
        <div className="shell relative z-10 grid pt-10 lg:min-h-[min(44rem,calc(100dvh-7.25rem))] lg:grid-cols-12 lg:content-center lg:py-16">
          <div className="lg:col-span-7">
            <h1 className="titulo-xl max-w-[13ch]">El hospital de tu perro y tu gato, abierto a toda hora</h1>
            <p className="mt-6 max-w-[22rem] text-lg text-on-surface-variant">
              Urgencias, medicina felina, cirugía y laboratorio propio en {SITE.ciudad}.
            </p>
            <div className="mt-8 flex flex-col gap-3 lg:max-w-[22rem]">
              <Link href="/urgencias" className="boton boton-urgente min-h-14">
                <Phone className="h-5 w-5" aria-hidden="true" /> Tengo una urgencia ahora
              </Link>
              <Link href="/agendar" className="boton boton-linea min-h-14">
                Agendar consulta o control
              </Link>
            </div>
          </div>
        </div>
        <div className="relative mt-10 aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[67%]">
          <Foto
            nombre="portada"
            alt="Un gato atigrado echado y un perro negro sentado, juntos sobre una banca"
            sizes="(min-width: 1024px) 67vw, 100vw"
            posicion="60% 60%"
            portada
          />
        </div>
      </section>

      <section aria-label="Lo que nos distingue" className="bg-primary-deep text-on-deep">
        <dl className="shell grid grid-cols-2 lg:grid-cols-4">
          {DIFERENCIAS.map(([dato, texto], i) => (
            <div key={dato} className={`py-7 pr-5 lg:px-8 lg:first:pl-0 ${i ? "lg:border-l lg:border-white/15" : ""}`}>
              <dt className="font-display text-2xl font-medium sm:text-3xl">{dato}</dt>
              <dd className="mt-1 text-on-deep-variant">{texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-xl">¿A quién traes hoy?</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Puerta href="/especialidades?especie=perro" foto="perro-caricia" alt="Perro dorado recibiendo una caricia" titulo="Mi perro" texto="Consultas, vacunas, imágenes y cirugía." posicion="50% 12%" clase="lg:col-span-7" />
          <Puerta href="/especialidades?especie=gato" foto="gato-sillon" alt="Gato atigrado echado en un sillón" titulo="Mi gato" texto="Consulta más larga y sala sin perros." clase="lg:col-span-5" />
          <Link href="/urgencias" className="group flex items-center justify-between gap-6 rounded-lg border-2 border-urgent bg-urgent-surface p-6 sm:p-8 lg:col-span-5">
            <span>
              <span className="titulo-m block font-display font-medium text-urgent">Es una urgencia</span>
              <span className="mt-1 block text-on-surface-variant">Revisa los signos y avisa que vienes.</span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 text-urgent transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link href="/planes" className="group flex items-center justify-between gap-6 rounded-lg bg-surface-alt p-6 sm:p-8 lg:col-span-7">
            <span>
              <span className="titulo-m block font-display font-medium">Quiero prevenir</span>
              <span className="mt-1 block text-on-surface-variant">
                Planes con controles, vacunas y exámenes desde {formatoClp(mensualDesde)} al mes.
              </span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="titulo-l">Los valores, antes de venir</h2>
            <p className="mt-4 text-on-surface-variant">
              Son precios desde. Si tu mascota necesita algo más, te entregamos el presupuesto por escrito.
            </p>
            <Link href="/especialidades" className="boton boton-linea mt-6">
              Ver todas las atenciones
            </Link>
          </div>
          <ul className="lg:col-span-8">
            {DESTACADOS.map((s) => (
              <li key={s.id} className="border-t border-border last:border-b">
                <Link
                  href={`/agendar?servicio=${s.id}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[1fr_7rem_auto_1.5rem]"
                >
                  <span>
                    <span className="block text-lg font-semibold group-hover:text-primary">{s.nombre}</span>
                    <span className="block text-on-surface-variant">{s.resumen}</span>
                  </span>
                  <span className="hidden text-outline sm:block">{duracion(s.duracionMin)}</span>
                  <span className="text-right">
                    <span className="block text-sm text-outline">Desde</span>
                    <span className="font-semibold tabular-nums">{formatoClp(s.desde)}</span>
                  </span>
                  <ArrowRight className="hidden h-5 w-5 text-primary transition-transform group-hover:translate-x-1 sm:block" aria-hidden="true" />
                  <span className="sr-only">Agendar</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-surface-alt">
        <div className="relative aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
          <Foto nombre="gato-perfil" alt="Perfil de un gato mirando hacia un costado" sizes="100vw" posicion="100% 30%" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-bg/85 via-bg/50 via-40% to-transparent to-60% lg:block" />
        </div>
        <div className="shell relative py-10 lg:flex lg:min-h-[36rem] lg:items-center lg:py-20">
          <div className="max-w-md">
            <h2 className="titulo-l">Un gato asustado no se puede examinar bien</h2>
            <p className="mt-5 text-lg">
              Nuestro protocolo Cat-Friendly parte por no apurarlo: entrada propia, luz baja, feromonas y un examen que
              puede empezar dentro del transportador.
            </p>
            <Link href="/agendar?servicio=consulta-felina&especie=gato" className="boton boton-primario mt-7">
              Agendar consulta felina
            </Link>
          </div>
        </div>
      </section>

      <section className="shell seccion grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <PlanoSalas />
        </div>
        <div className="lg:col-span-5">
          <h2 className="titulo-l">Un edificio pensado para que nadie se estrese</h2>
          <div className="mt-8">
            <div aria-hidden="true" className="grid grid-cols-2 gap-5 pb-3 text-sm text-outline">
              <span>Atención básica</span>
              <span className="font-semibold text-primary">NorteVet</span>
            </div>
            <dl>
              {COMPARACION.map(([que, basica, aqui]) => (
                <div key={que} className="grid grid-cols-2 gap-x-5 border-t border-border py-4">
                  <dt className="col-span-2 mb-1 font-semibold">{que}</dt>
                  <dd className="text-outline">
                    <span className="sr-only">Atención básica: </span>
                    {basica}
                  </dd>
                  <dd>
                    <span className="sr-only">NorteVet: </span>
                    {aqui}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">¿Es urgente o puede esperar?</h2>
          <p className="mt-4 mb-10 max-w-xl text-on-surface-variant">Marca lo que ves y te decimos con cuánta prisa venir.</p>
          <Semaforo />
        </div>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-2xl">Un año de cuidados en cuotas iguales</h2>
        <p className="mt-4 mb-10 max-w-xl text-on-surface-variant">
          Elige especie y etapa. Comparamos el plan con lo que pagarías por separado.
        </p>
        <SelectorPlan />
      </section>

      <section className="border-y border-border bg-surface">
        <div className="shell seccion grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="titulo-l">Su historia clínica, en tu teléfono</h2>
            <p className="mt-4 mb-8 max-w-md text-on-surface-variant">
              Vacunas, recetas y exámenes en un solo carnet, con aviso antes de cada refuerzo.
            </p>
            <Carnet />
          </div>
          <div className="flex flex-col justify-between gap-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <Foto nombre="laboratorio" alt="Mano con guante ajustando un microscopio" sizes="(min-width: 1024px) 600px, 100vw" />
            </div>
            <PanelLaboratorio paciente={PACIENTES.perro} />
            <Link href="/carnet-digital" className="enlace inline-flex min-h-11 items-center self-start">
              Probar el carnet completo
            </Link>
          </div>
        </div>
      </section>

      <section className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="titulo-l">Quién va a atender a tu mascota</h2>
          <Link href="/equipo" className="boton boton-linea mt-6">
            Conocer al equipo
          </Link>
        </div>
        <ul className="lg:col-span-8">
          {EQUIPO.slice(0, 4).map((p) => (
            <li key={p.id} className="grid grid-cols-[4rem_1fr] gap-x-5 border-t border-border py-5 last:border-b">
              <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-lg bg-surface-alt font-display text-xl text-primary">
                {p.iniciales}
              </span>
              <span>
                <span className="block text-lg font-semibold">{p.nombre}</span>
                <span className="block text-primary">{p.area}</span>
                <span className="mt-1 block text-on-surface-variant">{p.enfoque}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="titulo-l">Así se vive una visita</h2>
            <p className="mt-3 text-sm text-on-surface-variant">Relatos ilustrativos, escritos para esta demostración.</p>
            <div className="mt-8 space-y-8">
              {EXPERIENCIAS.map((e) => (
                <figure key={e.quien} className="border-l-2 border-primary pl-5">
                  <blockquote className="font-display text-xl leading-snug">{e.texto}</blockquote>
                  <figcaption className="mt-3 text-sm text-on-surface-variant">
                    {e.quien}. {e.paciente}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="titulo-l mb-8">Antes de que preguntes</h2>
            <Preguntas />
          </div>
        </div>
      </section>

      <section className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative min-h-72 overflow-hidden rounded-lg lg:col-span-6">
          <Foto nombre="perro-mesa" alt="Bulldog francés sentado en la mesa de examen" sizes="(min-width: 1024px) 620px, 100vw" />
        </div>
        <div className="lg:col-span-6 lg:py-8">
          <h2 className="titulo-l">Te esperamos en {SITE.sector}</h2>
          <dl className="mt-7">
            {HORARIOS.map((h) => (
              <div key={h.dias} className="flex justify-between gap-6 border-t border-border py-4">
                <dt>
                  <span className="font-semibold">{h.dias}</span>
                  <span className="block text-on-surface-variant">{h.detalle}</span>
                </dt>
                <dd className="shrink-0 tabular-nums">{h.horas}</dd>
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

function Puerta({ href, foto, alt, titulo, texto, clase, posicion }: { posicion?: string; href: string; foto: string; alt: string; titulo: string; texto: string; clase: string }) {
  return (
    <Link href={href} className={`group overflow-hidden rounded-lg border border-border bg-surface ${clase}`}>
      <span className="relative block h-64 overflow-hidden sm:h-80">
        <Foto nombre={foto} alt={alt} sizes="(min-width: 1024px) 720px, 100vw" posicion={posicion} className="transition-transform duration-500 group-hover:scale-[1.03]" />
      </span>
      <span className="flex items-center justify-between gap-6 p-6">
        <span>
          <span className="titulo-m block font-display font-medium">{titulo}</span>
          <span className="mt-1 block text-on-surface-variant">{texto}</span>
        </span>
        <ArrowRight className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
