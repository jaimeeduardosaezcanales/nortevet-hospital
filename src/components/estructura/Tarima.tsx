import type { ReactNode } from "react";

/** Apertura de las páginas interiores: texto a la izquierda, algo de pie en el estudio a la derecha. */
export function Tarima({ titulo, texto, extra, children }: { titulo: string; texto: string; extra?: ReactNode; children: ReactNode }) {
  return (
    <section className="tarima">
      <div className="shell grid items-end gap-8 pt-12 lg:grid-cols-2 lg:gap-12 lg:pt-10">
        <div className="lg:self-center lg:pb-10">
          <h1 className="titulo-xl">{titulo}</h1>
          <p className="mt-5 max-w-md text-lg text-on-surface-variant">{texto}</p>
          {extra}
        </div>
        {children}
      </div>
    </section>
  );
}
