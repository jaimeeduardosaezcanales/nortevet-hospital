import Link from "next/link";
import { Foto } from "@/components/Foto";
import { PlanoSalas } from "@/components/piezas/PlanoSalas";
import { EQUIPO, INSTALACIONES } from "@/data/equipo";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/equipo",
  "Equipo e instalaciones",
  "Dirección médica, medicina felina, cirugía, imagenología y urgencias nocturnas. Conoce quién atiende y con qué equipos.",
);

export default function Equipo() {
  const conFoto = INSTALACIONES.filter((i) => i.foto);
  const sinFoto = INSTALACIONES.filter((i) => !i.foto);
  return (
    <>
      <section className="shell grid items-end gap-10 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
        <div className="lg:col-span-7">
          <h1 className="titulo-xl">Sabes quién lo atiende, de día y de noche</h1>
          <p className="mt-5 max-w-lg text-lg text-on-surface-variant">
            Cada área tiene un responsable con nombre. Todos trabajan con manejo de bajo estrés para perros y gatos.
          </p>
        </div>
        <p className="border-l-4 border-accent pl-4 text-on-surface-variant lg:col-span-5">
          Equipo ficticio, creado para esta demostración. En un sitio real, aquí van las fotos y títulos de cada profesional.
        </p>
      </section>

      <section className="shell seccion">
        <h2 className="sr-only">Equipo médico</h2>
        {EQUIPO.map((p) => (
          <article key={p.id} className="grid gap-x-8 gap-y-5 border-t border-border-strong py-8 sm:grid-cols-[7rem_1fr] lg:grid-cols-[9rem_5fr_4fr]">
            <span aria-hidden="true" className="flex h-24 w-24 items-center justify-center rounded-lg bg-primary-deep font-display text-3xl text-on-deep lg:h-32 lg:w-32 lg:text-4xl">
              {p.iniciales}
            </span>
            <div>
              <p className="font-semibold text-primary">{p.area}</p>
              <h3 className="titulo-l">{p.nombre}</h3>
              <p className="mt-3 max-w-lg text-lg text-on-surface-variant">{p.enfoque}</p>
              {p.agenda && (
                <Link href={`/agendar?profesional=${p.id}`} className="enlace mt-2 inline-flex min-h-11 items-center">
                  Agendar con {p.nombre}
                </Link>
              )}
            </div>
            <dl className="sm:col-start-2 lg:col-start-3">
              {[
                ["Formación", p.formacion],
                ["Experiencia", `${p.experiencia} años`],
                ["Atiende", p.horario],
              ].map(([que, valor]) => (
                <div key={que} className="grid grid-cols-[7rem_1fr] border-b border-border py-2.5 first:pt-0">
                  <dt className="text-outline">{que}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <section className="border-y border-border bg-surface">
        <div className="shell seccion">
          <h2 className="titulo-l max-w-2xl">Lo necesario para resolverlo aquí mismo</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {conFoto.map((i, n) => (
              <figure key={i.nombre} className={n === 0 ? "lg:col-span-7" : "lg:col-span-5"}>
                <div className="relative h-72 overflow-hidden rounded-lg sm:h-96">
                  <Foto
                    nombre={i.foto!}
                    alt={i.foto === "pabellon" ? "Manos con guantes pasando un instrumento en pabellón" : "Mano con guante ajustando un microscopio"}
                    sizes="(min-width: 1024px) 720px, 100vw"
                  />
                </div>
                <figcaption className="mt-4">
                  <span className="block text-lg font-semibold">{i.nombre}</span>
                  <span className="text-on-surface-variant">{i.detalle}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {sinFoto.map((i) => (
              <div key={i.nombre} className="border-t border-border py-5">
                <dt className="text-lg font-semibold">{i.nombre}</dt>
                <dd className="text-on-surface-variant">{i.detalle}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell seccion grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="titulo-l">Tres entradas, ningún cruce</h2>
          <p className="mt-4 text-on-surface-variant">
            Gatos, perros y urgencias tienen acceso, espera y hospitalización propios. Los pacientes infecciosos quedan en una
            sala aislada, con aire y salida independientes.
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
