import Link from "next/link";
import { X } from "lucide-react";
import { Foto } from "@/components/Foto";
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
  `Controles, vacunas y exámenes en cuotas iguales desde ${formatoClp(mensualDesde)} al mes. Compara el plan con el valor suelto.`,
);

export default function Planes() {
  return (
    <>
      <section className="shell pt-12 lg:pt-16">
        <h1 className="titulo-xl max-w-3xl">Prevenir, en cuotas iguales</h1>
        <p className="mt-5 mb-12 max-w-lg text-lg text-on-surface-variant">
          Elige especie y etapa. Verás la cuota, lo que cubre y cuánto pagarías por separado.
        </p>
        <SelectorPlan completo />
      </section>

      <section className="shell seccion grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <h2 className="titulo-l mb-8">Qué incluye cada etapa</h2>
          <TablaPlanes />
        </div>
        <div className="lg:col-span-4 lg:pt-24">
          <h3 className="titulo-m">Qué queda fuera</h3>
          <ul className="mt-4">
            {NO_INCLUYE.map((n) => (
              <li key={n} className="flex gap-3 border-t border-border py-3.5">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-outline" aria-hidden="true" /> {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">Calendario de vacunas en Chile</h2>
          <p className="mt-4 max-w-2xl text-on-surface-variant">
            Es orientativo. La antirrábica y el registro son obligatorios; el resto lo ajusta el veterinario según la salud y
            el riesgo de cada paciente.
          </p>
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {ESPECIES.map((e) => (
              <div key={e.id}>
                <h3 className="titulo-m">{e.label}</h3>
                <ol className="mt-5 border-l-2 border-primary">
                  {CALENDARIO[e.id].map((v) => (
                    <li key={v.que} className="relative pb-6 pl-7 last:pb-0">
                      <span aria-hidden="true" className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full bg-primary" />
                      <p className="text-sm text-on-surface-variant">{v.edad}</p>
                      <p className="text-lg font-semibold">{v.que}</p>
                      <p className="text-on-surface-variant">{v.nota}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm text-on-surface-variant">
            Basado en la{" "}
            <a href="https://wsava.org/wp-content/uploads/2024/05/2024-Guidelines-for-the-Vaccination-of-Dogs-and-Cats.pdf" target="_blank" rel="noreferrer" className="enlace">
              guía de vacunación WSAVA 2024
            </a>
            , el reglamento chileno de control de la rabia y la Ley 21.020.
          </p>
        </div>
      </section>

      <section className="shell seccion grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 className="titulo-l">Condiciones, sin letra chica</h2>
          <dl className="mt-8">
            {CONDICIONES.map((c) => (
              <div key={c.titulo} className="grid gap-x-8 gap-y-1 border-t border-border py-5 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{c.titulo}</dt>
                <dd className="text-on-surface-variant">{c.texto}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={enlaceWhatsapp("Hola NorteVet, tengo dudas sobre los planes preventivos.")} target="_blank" rel="noreferrer" className="boton boton-primario">
              Resolver dudas por WhatsApp
            </a>
            <Link href="/agendar?servicio=consulta-general" className="boton boton-linea">
              Partir con una consulta
            </Link>
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-lg lg:col-span-5">
          <Foto nombre="perro-gato-casa" alt="Un perro sentado junto a un gato echado en casa" sizes="(min-width: 1024px) 500px, 100vw" posicion="60% 50%" />
        </div>
      </section>
    </>
  );
}
