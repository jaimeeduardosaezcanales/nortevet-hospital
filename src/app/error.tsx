"use client";

import { useEffect } from "react";
import { SITE } from "@/data/sitio";

export default function ErrorDePagina({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[60dvh] flex-col justify-center py-16">
      <h1 className="titulo-l max-w-xl">No pudimos cargar esta página</h1>
      <p className="mt-4 max-w-md text-lg text-on-surface-variant">
        Vuelve a intentarlo. Si es una urgencia, no esperes: llama.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={retry} className="boton boton-primario">
          Reintentar
        </button>
        <a href={`tel:${SITE.telefono}`} className="boton boton-linea">
          Llamar al {SITE.telefonoVisible}
        </a>
      </div>
    </section>
  );
}
