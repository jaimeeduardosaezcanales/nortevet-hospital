import Link from "next/link";
import { Foto } from "@/components/Foto";
import { Nota } from "@/components/piezas/Nota";
import { PlanoSalas } from "@/components/piezas/PlanoSalas";
import { EQUIPO, INSTALACIONES } from "@/data/equipo";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/equipo",
  "Equipo e instalaciones",
  "Dirección médica, medicina felina, cirugía, imagenología y urgencias nocturnas. Conoce quién atiende y con qué equipos."
);

/** El degradado de la portada en cinco pasos. Dos fichas anchas arriba y tres abajo. */
const MURO = [
  "bg-primary-deep text-on-primary lg:col-span-3",
  "bg-gato text-on-primary lg:col-span-3",
  "bg-pardo text-on-primary lg:col-span-2",
  "bg-medio text-on-primary lg:col-span-2",
  "bg-perro lg:col-span-2",
];

/** Dos salas con foto y cuatro equipos, en el orden de los datos. */
const SALA = [
  "bg-primary-deep text-on-deep lg:col-span-7",
  "bg-surface lg:col-span-5",
  "min-h-44 bg-surface lg:col-span-3",
  "min-h-44 bg-perro lg:col-span-3",
  "min-h-44 bg-surface-alt lg:col-span-3",
  "min-h-44 bg-gato text-on-primary lg:col-span-3",
];

export default function Equipo() {
  return (
    <>
      <section className="shell pt-12 lg:pt-14">
        <h1 className="titulo-xl max-w-4xl">Sabes quién lo atiende, de día y de noche</h1>
        <p className="mt-5 max-w-lg text-lg text-on-surface-variant">
          Cada área tiene un responsable con nombre. Todos trabajan con manejo de bajo estrés para perros y gatos.
        </p>
        <Nota clase="mt-6 max-w-2xl">
          Equipo ficticio, creado para esta demostración. En un sitio real, aquí van las fotos y títulos de cada profesional.
        </Nota>
      </section>

      <section className="shell pt-10 lg:pt-14">
        <h2 className="sr-only">Equipo médico</h2>
        <div className="grid gap-4 lg:grid-cols-6">
          {EQUIPO.map((p, i) => (
            <article key={p.id} className={`flex flex-col rounded-lg p-6 sm:p-8 ${MURO[i]}`}>
              <div className="flex items-start justify-between gap-4">
                <p className="text-lg font-semibold">{p.area}</p>
                <span
                  aria-hidden="true"
                  className="font-display text-[4.5rem] leading-[0.8] font-semibold tracking-[-0.05em] sm:text-8xl sm:leading-[0.8]"
                >
                  {p.iniciales}
                </span>
              </div>
              <h3 className="titulo-l mt-14 lg:mt-20">{p.nombre}</h3>
              <p className="mt-3 max-w-md text-lg">{p.enfoque}</p>
              <dl className="mt-6 space-y-3 border-t border-current/30 pt-5">
                {[
                  ["Formación", p.formacion],
                  ["Experiencia", `${p.experiencia} años`],
                  ["Atiende", p.horario],
                ].map(([que, valor]) => (
                  <div key={que} className="grid grid-cols-[6.5rem_1fr] gap-x-3">
                    <dt>{que}</dt>
                    <dd className="font-semibold">{valor}</dd>
                  </div>
                ))}
              </dl>
              {p.agenda && (
                <div className="mt-auto pt-7">
                  <Link href={`/agendar?profesional=${p.id}`} className="boton bg-surface text-on-surface hover:bg-surface-alt">
                    Agendar hora<span className="sr-only"> con {p.nombre}</span>
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-2xl">Lo necesario para resolverlo aquí mismo</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {INSTALACIONES.map((i, n) => (
            <div key={i.nombre} className={`flex flex-col overflow-hidden rounded-lg ${SALA[n]}`}>
              {i.foto && (
                <div className="relative h-64 sm:h-80">
                  <Foto
                    nombre={i.foto}
                    alt={i.foto === "pabellon" ? "Manos con guantes pasando una tijera quirúrgica" : "Mano con guante ajustando un microscopio"}
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className={i.foto === "pabellon" ? "grayscale" : ""}
                  />
                </div>
              )}
              <div className="mt-auto p-6 sm:p-8">
                <h3 className="titulo-m">{i.nombre}</h3>
                <p className="mt-2">{i.detalle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="shell grid items-center pb-[clamp(4.5rem,9vw,8rem)] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="titulo-l">Tres entradas, ningún cruce</h2>
          <p className="mt-4 text-on-surface-variant">
            Gatos, perros y urgencias tienen acceso, espera y hospitalización propios. Los pacientes infecciosos quedan en una sala aislada, con aire
            y salida independientes.
          </p>
          <Link href="/contacto" className="boton boton-linea mt-7">
            Cómo llegar
          </Link>
        </div>
        <div className="lg:col-span-7">
          <PlanoSalas />
        </div>
      </section>
    </>
  );
}
