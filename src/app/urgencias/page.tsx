import { Clock, DoorOpen, Phone, SquareParking } from "lucide-react";
import { Foto } from "@/components/Foto";
import { AvisoCamino } from "@/components/piezas/AvisoCamino";
import { Nota } from "@/components/piezas/Nota";
import { Semaforo } from "@/components/piezas/Semaforo";
import { servicio } from "@/data/servicios";
import { SITE } from "@/data/sitio";
import { formatoClp } from "@/lib/formato";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/urgencias",
  "Urgencias veterinarias 24/7 en Valdivia",
  "Revisa si es urgente, avisa que vienes en camino y conoce el valor diurno y nocturno antes de llegar."
);

const TARIFAS = [
  { ...servicio("urgencia-diurna"), titulo: "De día", cuando: "Lunes a sábado, 08:00 a 20:00" },
  { ...servicio("urgencia-nocturna"), titulo: "Noche, domingo o festivo", cuando: "Desde las 20:00, y todo el día en domingos y festivos" },
];

const LLEGADA = [
  {
    icono: SquareParking,
    titulo: "Estaciona frente al acceso rojo",
    texto: "Dos lugares reservados para urgencias. Deja el auto y entra, después lo mueves.",
  },
  { icono: DoorOpen, titulo: "Entra directo", texto: "No pasas por recepción. Si no puedes cargarlo, toca el timbre y salimos con camilla." },
  { icono: Clock, titulo: "Triaje al llegar", texto: "Se atiende primero al más grave. Te decimos cuánto esperar y qué cuesta antes de seguir." },
];

const TRASLADO = [
  {
    titulo: "Si es un gato",
    foto: "gato-perfil",
    alt: "Gato atigrado de perfil, atento",
    tono: "bg-gato text-on-primary",
    pasos: [
      "Usa el transportador, o una caja cerrada con agujeros.",
      "Cúbrelo con una toalla para que no vea.",
      "Si no quiere entrar, envuélvelo completo en una toalla gruesa.",
      "Llévalo en el piso del auto, nunca suelto.",
    ],
  },
  {
    titulo: "Si es un perro golpeado",
    foto: "perro-pasillo",
    alt: "Perro blanco caminando junto a dos personas de la clínica",
    tono: "bg-perro",
    pasos: [
      "Acércate despacio: con dolor, hasta el más manso puede morder.",
      "Deslízalo sobre una tabla o una manta firme, sin doblar la espalda.",
      "Si sangra, presiona con un paño limpio y no lo levantes para mirar.",
      "Que alguien vaya con él mientras otra persona maneja.",
    ],
  },
];

export default function Urgencias() {
  return (
    <>
      <section className="shell pt-10 lg:pt-14">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="titulo-xl">Si dudas, ven</h1>
            <p className="mt-4 max-w-md text-lg text-on-surface-variant">Estamos despiertos las 24 horas. Llama en el camino y preparamos el box.</p>
          </div>
          <Nota clase="lg:justify-self-end lg:max-w-lg">
            <strong>Este hospital es una demostración y no atiende.</strong> Si tu mascota tiene una urgencia real, llama a una clínica veterinaria
            abierta cerca de ti.
          </Nota>
        </div>
        <a
          href={`tel:${SITE.telefono}`}
          className="mt-8 block rounded-lg bg-urgent px-5 py-7 text-on-primary transition-colors hover:bg-[#9d1016] sm:px-10 sm:py-10"
        >
          <span className="flex items-center gap-3 text-xl font-semibold sm:text-2xl">
            <Phone className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" /> Llamar ahora
          </span>
          <span className="numero mt-4 block sm:mt-6">
            <span>{SITE.telefonoVisible}</span>
          </span>
        </a>
        <h2 className="sr-only">Valor de la atención</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {TARIFAS.map((t, i) => (
            <div
              key={t.id}
              className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-5 rounded-lg p-6 sm:p-8 ${i ? "bg-primary-deep text-on-deep" : "bg-surface"}`}
            >
              <dt className="max-w-[17rem]">
                <span className="text-lg font-semibold">{t.titulo}</span>
                <span className={`block ${i ? "text-on-deep-variant" : "text-on-surface-variant"}`}>{t.cuando}</span>
              </dt>
              <dd>
                <span className="text-sm">Desde </span>
                <span className="titulo-l font-display">{formatoClp(t.desde)}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-3xl text-on-surface-variant">
          Incluye triaje, evaluación y estabilización inicial. Exámenes, remedios y hospitalización se presupuestan aparte.
        </p>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l">¿Qué está pasando?</h2>
        <p className="mt-4 mb-10 max-w-xl text-on-surface-variant">Elige la especie y marca todo lo que ves. Manda siempre el signo más grave.</p>
        <Semaforo />
      </section>

      <section id="aviso" className="bg-surface-alt">
        <div className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="titulo-l">Avisa que vienes en camino</h2>
            <p className="mt-4 max-w-md text-on-surface-variant">Cuatro datos bastan para tener listo el oxígeno, la camilla o el pabellón.</p>
            <ol className="mt-10 space-y-7">
              {LLEGADA.map((l) => (
                <li key={l.titulo} className="flex gap-4">
                  <l.icono className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <span className="block text-lg font-semibold">{l.titulo}</span>
                    <span className="block max-w-md text-on-surface-variant">{l.texto}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6">
            <AvisoCamino />
          </div>
        </div>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l max-w-2xl">Cómo trasladarlo sin empeorar las cosas</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {TRASLADO.map((t) => (
            <article key={t.titulo} className={`flex flex-col overflow-hidden rounded-lg ${t.tono}`}>
              <div className="relative aspect-[16/9]">
                <Foto nombre={t.foto} alt={t.alt} sizes="(min-width: 1024px) 650px, 100vw" />
              </div>
              <div className="px-6 py-8 sm:p-10">
                <h3 className="titulo-l">{t.titulo}</h3>
                <ol className="mt-5 space-y-4 text-lg">
                  {t.pasos.map((p, i) => (
                    <li key={p} className="flex gap-4">
                      <span aria-hidden="true" className="w-5 shrink-0 font-semibold">
                        {i + 1}
                      </span>
                      {p}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-surface px-6 py-8 sm:p-10 lg:grid lg:grid-cols-12 lg:gap-12">
          <h3 className="titulo-l lg:col-span-5">Qué traer, si alcanzas</h3>
          <ul className="mt-5 grid list-disc gap-x-10 gap-y-3 pl-5 marker:text-medio sm:grid-cols-2 lg:col-span-7 lg:mt-1">
            <li>Carnet de vacunas o número de microchip</li>
            <li>Los remedios que toma, con su caja</li>
            <li>El envase de lo que comió, si fue un tóxico</li>
            <li>Un video de la crisis, si ya pasó</li>
          </ul>
        </div>
      </section>
    </>
  );
}
