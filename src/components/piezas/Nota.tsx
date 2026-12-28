import type { ReactNode } from "react";
import { Info } from "lucide-react";

/** Aviso en línea: borde completo e icono, sin barras de color al costado. */
export function Nota({ children, clase = "", rol }: { children: ReactNode; clase?: string; rol?: "alert" }) {
  return (
    <div role={rol} className={`flex gap-3 rounded-md border border-border-strong bg-surface p-4 ${clase}`}>
      <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
