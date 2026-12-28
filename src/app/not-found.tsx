import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Animales } from "@/components/piezas/Animales";
import { SITE } from "@/data/sitio";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <section className="estudio">
      <div className="shell">
        <div className="palabra palabra-corta" aria-hidden="true">
          <span>404</span>
        </div>
      </div>
      <Animales />
      <div className="shell relative pt-12 pb-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0">
        <h1 className="titulo-l">Esta página se escapó</h1>
        <p className="mt-3 text-lg text-on-surface-variant">El enlace no existe o cambió de lugar.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="boton boton-primario">
            Volver al inicio
          </Link>
          <a href={`tel:${SITE.telefono}`} className="boton boton-linea">
            <Phone className="h-5 w-5" aria-hidden="true" /> Llamar a urgencias
          </a>
        </div>
      </div>
    </section>
  );
}
