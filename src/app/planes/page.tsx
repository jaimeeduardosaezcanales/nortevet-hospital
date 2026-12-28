import Link from "next/link";
import { X } from "lucide-react";
import { Tarima } from "@/components/estructura/Tarima";
import { Foto } from "@/components/Foto";
import { Animales } from "@/components/piezas/Animales";
import { SelectorPlan } from "@/components/piezas/SelectorPlan";
import { TablaPlanes } from "@/components/piezas/TablaPlanes";
import { CONDICIONES, mensualDesde, NO_INCLUYE } from "@/data/planes";
import { ESPECIES } from "@/data/tipos";
import { CALENDARIO } from "@/data/vacunas";
import { formatoClp } from "@/lib/formato";
import { meta } from "@/lib/seo";
import { enlaceWhatsapp } from "@/lib/whatsapp";

export const metadata = meta(
  "/planes",
  "Planes preventivos para perros y gatos",
  `Controles, vacunas y exámenes en cuotas iguales desde ${formatoClp(mensualDesde)} al mes. Compara el plan con el valor suelto.`
);

export default function Planes() {
  return (
    <>
      <Tarima titulo="Prevenir, en cuotas iguales" texto="Elige especie y etapa. Verás la cuota, lo que cubre y cuánto pagarías por separado.">
        <Animales solo="perro" />
      </Tarima>
      <section className="shell pt-10 lg:pt-14">
        <SelectorPlan completo />
      </section>

      <section className="shell seccion grid gap-4 lg:grid-cols-12">
        <h2 className="titulo-l mb-4 lg:col-span-12">Qué incluye cada etapa</h2>
        <div className="lg:col-span-8">
          <div className="rounded-lg bg-surface px-4 py-6 sm:p-9">
            <TablaPlanes />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-lg bg-primary-deep p-7 text-on-deep sm:p-9 lg:col-span-4">
          <h3 className="titulo-l">Qué queda fuera</h3>
          <ul className="space-y-4">
            {NO_INCLUYE.map((n) => (
              <li key={n} className="flex gap-3">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-perro" aria-hidden="true" /> {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">Calendario de vacunas en Chile</h2>
          <p className="mt-4 max-w-2xl text-on-surface-variant">
            Es orientativo. La antirrábica y el registro son obligatorios; el resto lo ajusta el veterinario según la salud y el riesgo de cada
            paciente.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {ESPECIES.map((e) => (
              <div key={e.id} className={`rounded-lg px-6 py-8 sm:p-10 ${e.id === "gato" ? "bg-gato text-on-primary" : "bg-perro"}`}>
                <h3 className="titulo-l">{e.label}</h3>
                <ol className="mt-6">
                  {CALENDARIO[e.id].map((v) => (
                    <li key={v.que} className="grid gap-x-6 border-t border-current/25 py-4 sm:grid-cols-[9.5rem_1fr]">
                      <p>{v.edad}</p>
                      <div>
                        <p className="text-lg leading-snug font-semibold">{v.que}</p>
                        <p className="mt-0.5">{v.nota}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm text-on-surface-variant">
            Basado en la{" "}
            <a
              href="https://wsava.org/wp-content/uploads/2024/05/2024-Guidelines-for-the-Vaccination-of-Dogs-and-Cats.pdf"
              target="_blank"
              rel="noreferrer"
              className="enlace"
            >
              guía de vacunación WSAVA 2024
            </a>
            , el reglamento chileno de control de la rabia y la Ley 21.020.
          </p>
        </div>
      </section>

      <section className="shell seccion grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative min-h-80 overflow-hidden rounded-lg lg:col-span-5">
          <Foto nombre="gato-sillon" alt="Gato atigrado echado en un sillón" sizes="(min-width: 1024px) 520px, 100vw" posicion="38% 50%" />
        </div>
        <div className="lg:col-span-7">
          <h2 className="titulo-l">Condiciones, sin letra chica</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {CONDICIONES.map((c) => (
              <div key={c.titulo}>
                <dt className="text-lg font-semibold">{c.titulo}</dt>
                <dd className="mt-1 text-on-surface-variant">{c.texto}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={enlaceWhatsapp("Hola NorteVet, tengo dudas sobre los planes preventivos.")}
              target="_blank"
              rel="noreferrer"
              className="boton boton-primario"
            >
              Resolver dudas por WhatsApp
            </a>
            <Link href="/agendar?servicio=consulta-general" className="boton boton-linea">
              Partir con una consulta
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
