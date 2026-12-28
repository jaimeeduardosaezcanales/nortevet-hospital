import { Suspense } from "react";
import { Foto } from "@/components/Foto";
import { Catalogo, CatalogoDesdeUrl } from "@/components/piezas/Catalogo";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/especialidades",
  "Especialidades y aranceles",
  "Consulta, vacunas, cirugía, imágenes, laboratorio, medicina felina y odontología. Qué incluye cada atención, cómo prepararse y su valor desde.",
);

export default function Especialidades() {
  return (
    <>
      <section className="shell grid items-end gap-8 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
        <div className="lg:col-span-6 lg:pb-12">
          <h1 className="titulo-xl">Qué hacemos y cuánto cuesta</h1>
          <p className="mt-5 max-w-md text-lg text-on-surface-variant">
            Todos los valores son desde. Lo que se agregue va en un presupuesto que apruebas antes.
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg lg:col-span-6">
          <Foto nombre="cachorro-manos" alt="Cachorro de pelo rizado en brazos durante una consulta" sizes="(min-width: 1024px) 620px, 100vw" portada />
        </div>
      </section>
      <section className="shell seccion">
        <Suspense fallback={<Catalogo />}>
          <CatalogoDesdeUrl />
        </Suspense>
      </section>
    </>
  );
}
