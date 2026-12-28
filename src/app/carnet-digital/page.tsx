import { CarnetCompleto } from "@/components/piezas/CarnetCompleto";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/carnet-digital",
  "Carnet digital de vacunas",
  "Prueba el carnet con dos pacientes de ejemplo: vacunas al día, historial, exámenes, recordatorios y certificado imprimible.",
);

export default function CarnetDigital() {
  return (
    <>
      <section className="no-imprimir shell pt-12 pb-10 lg:pt-16">
        <h1 className="titulo-xl max-w-3xl">El carnet que no se pierde en un cajón</h1>
        <p className="mt-5 max-w-lg text-lg text-on-surface-variant">
          Pruébalo con dos pacientes de ejemplo. Nada de lo que ves aquí corresponde a una mascota real.
        </p>
      </section>
      <CarnetCompleto />
    </>
  );
}
