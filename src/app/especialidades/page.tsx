import { Suspense } from "react";
import { Tarima } from "@/components/estructura/Tarima";
import { Animales } from "@/components/piezas/Animales";
import { Catalogo, CatalogoDesdeUrl } from "@/components/piezas/Catalogo";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/especialidades",
  "Especialidades y aranceles",
  "Consulta, vacunas, cirugía, imágenes, laboratorio, medicina felina y odontología. Qué incluye cada atención, cómo prepararse y su valor desde."
);

export default function Especialidades() {
  return (
    <>
      <Tarima titulo="Qué hacemos y cuánto cuesta" texto="Todos los valores son desde. Lo que se agregue va en un presupuesto que apruebas antes.">
        <Animales />
      </Tarima>
      <section className="shell pt-10 pb-[clamp(4.5rem,9vw,8rem)] lg:pt-14">
        <Suspense fallback={<Catalogo />}>
          <CatalogoDesdeUrl />
        </Suspense>
      </section>
    </>
  );
}
