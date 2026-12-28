"use client";

import { useEffect } from "react";
import { Tarima } from "@/components/estructura/Tarima";
import { Animales } from "@/components/piezas/Animales";
import { SITE } from "@/data/sitio";

export default function ErrorDePagina({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Tarima
      titulo="No pudimos cargar esta página"
      texto="Vuelve a intentarlo. Si es una urgencia, no esperes: llama."
      extra={
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={retry} className="boton boton-primario">
            Reintentar
          </button>
          <a href={`tel:${SITE.telefono}`} className="boton boton-linea">
            Llamar al {SITE.telefonoVisible}
          </a>
        </div>
      }
    >
      <Animales solo="gato" />
    </Tarima>
  );
}
