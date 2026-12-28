import { CarnetCompleto } from "@/components/piezas/CarnetCompleto";
import { meta } from "@/lib/seo";

export const metadata = meta(
  "/carnet-digital",
  "Carnet digital de vacunas",
  "Prueba el carnet con dos pacientes de ejemplo: vacunas al día, historial, exámenes, recordatorios y certificado imprimible."
);

export default function CarnetDigital() {
  return <CarnetCompleto />;
}
