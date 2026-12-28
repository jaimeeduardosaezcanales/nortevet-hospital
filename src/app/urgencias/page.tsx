import { Clock, DoorOpen, Phone, SquareParking } from "lucide-react";
import { Foto } from "@/components/Foto";
import { AvisoCamino } from "@/components/piezas/AvisoCamino";
import { Semaforo } from "@/components/piezas/Semaforo";
import { servicio } from "@/data/servicios";
import { SITE } from "@/data/sitio";
import { formatoClp } from "@/lib/formato";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/urgencias",
  "Urgencias veterinarias 24/7 en Valdivia",
  "Revisa si es urgente, avisa que vienes en camino y conoce el valor diurno y nocturno antes de llegar.",
);

const TARIFAS = [
  { ...servicio("urgencia-diurna"), titulo: "De día", cuando: "Lunes a sábado, 08:00 a 20:00" },
  { ...servicio("urgencia-nocturna"), titulo: "Noche, domingo o festivo", cuando: "Desde las 20:00, y todo el día en domingos y festivos" },
];

const LLEGADA = [
  { icono: SquareParking, titulo: "Estaciona frente al acceso rojo", texto: "Dos lugares reservados para urgencias. Deja el auto y entra, después lo mueves." },
  { icono: DoorOpen, titulo: "Entra directo", texto: "No pasas por recepción. Si no puedes cargarlo, toca el timbre y salimos con camilla." },
  { icono: Clock, titulo: "Triaje al llegar", texto: "Se atiende primero al más grave. Te decimos cuánto esperar y qué cuesta antes de seguir." },
];

const TRASLADO = [
  {
    titulo: "Si es un gato",
    foto: "gato-control",
    alt: "Gatito blanco sujetado con cuidado durante un control",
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
      <section className="border-b border-border bg-urgent-surface">
        <div className="shell grid gap-10 py-12 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-7">
            <h1 className="titulo-xl">Si dudas, ven</h1>
            <p className="mt-5 max-w-md text-lg">Estamos despiertos las 24 horas. Llama en el camino y preparamos el box.</p>
            <a href={`tel:${SITE.telefono}`} className="boton boton-urgente mt-8 min-h-16 w-full text-lg sm:w-auto sm:px-8">
              <Phone className="h-6 w-6" aria-hidden="true" /> Llamar al {SITE.telefonoVisible}
            </a>
            <p className="mt-6 max-w-lg border-l-4 border-on-surface pl-4">
              <strong>Este hospital es una demostración y no atiende.</strong> Si tu mascota tiene una urgencia real, llama a
              una clínica veterinaria abierta cerca de ti.
            </p>
          </div>
          <div className="lg:col-span-5">
            <h2 className="titulo-m">Valor de la atención</h2>
            <dl className="mt-4">
              {TARIFAS.map((t) => (
                <div key={t.id} className="flex items-end justify-between gap-6 border-t border-on-surface/20 py-5">
                  <dt>
                    <span className="text-lg font-semibold">{t.titulo}</span>
                    <span className="block text-on-surface-variant">{t.cuando}</span>
                  </dt>
                  <dd className="shrink-0 text-right">
                    <span className="block text-sm">Desde</span>
                    <span className="titulo-m font-display font-medium">{formatoClp(t.desde)}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-on-surface/20 pt-4 text-on-surface-variant">
              Incluye triaje, evaluación y estabilización inicial. Exámenes, remedios y hospitalización se presupuestan aparte.
            </p>
          </div>
        </div>
      </section>

      <section className="shell seccion">
        <h2 className="titulo-l">¿Qué está pasando?</h2>
        <p className="mt-4 mb-10 max-w-xl text-on-surface-variant">
          Elige la especie y marca todo lo que ves. Manda siempre el signo más grave.
        </p>
        <Semaforo />
      </section>

      <section id="aviso" className="bg-surface-alt">
        <div className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="titulo-l">Avisa que vienes en camino</h2>
            <p className="mt-4 max-w-md text-on-surface-variant">
              Cuatro datos bastan para tener listo el oxígeno, la camilla o el pabellón.
            </p>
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
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {TRASLADO.map((t) => (
            <article key={t.titulo}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Foto nombre={t.foto} alt={t.alt} sizes="(min-width: 1024px) 620px, 100vw" />
              </div>
              <h3 className="titulo-m mt-6">{t.titulo}</h3>
              <ol className="mt-3">
                {t.pasos.map((p, i) => (
                  <li key={p} className="flex gap-4 border-t border-border py-3">
                    <span aria-hidden="true" className="w-4 shrink-0 font-display text-lg text-primary">
                      {i + 1}
                    </span>
                    {p}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="mt-14 border-t border-border-strong pt-8 lg:grid lg:grid-cols-12 lg:gap-16">
          <h3 className="titulo-m lg:col-span-4">Qué traer, si alcanzas</h3>
          <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-8 lg:mt-0">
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
