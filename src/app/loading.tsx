import { Marca } from "@/components/estructura/Encabezado";

export default function Cargando() {
  return (
    <div role="status" className="flex min-h-[60dvh] items-center justify-center">
      <Marca className="h-12 w-12 animate-pulse text-primary" />
      <span className="sr-only">Cargando</span>
    </div>
  );
}
