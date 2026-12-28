import { Suspense } from "react";
import { Esqueleto, Reserva } from "@/components/agendar/Reserva";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/agendar",
  "Agendar hora",
  "Reserva la atención de tu perro o gato en cuatro pasos: elige servicio, día y profesional, y recibe tu código.",
);

export default function Agendar() {
  return (
    <div className="shell">
      <Suspense fallback={<Esqueleto />}>
        <Reserva />
      </Suspense>
    </div>
  );
}
