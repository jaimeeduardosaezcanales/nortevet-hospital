import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Foto } from "@/components/Foto";
import { SITE } from "@/data/sitio";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <section className="shell grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
      <div>
        <h1 className="titulo-l">Esta página se escapó</h1>
        <p className="mt-4 max-w-md text-lg text-on-surface-variant">El enlace no existe o cambió de lugar.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="boton boton-primario">
            Volver al inicio
          </Link>
          <a href={`tel:${SITE.telefono}`} className="boton boton-linea">
            <Phone className="h-5 w-5" aria-hidden="true" /> Llamar a urgencias
          </a>
        </div>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
        <Foto nombre="perro-gato-casa" alt="Un perro sentado junto a un gato echado" sizes="(min-width: 1024px) 600px, 100vw" />
      </div>
    </section>
  );
}
