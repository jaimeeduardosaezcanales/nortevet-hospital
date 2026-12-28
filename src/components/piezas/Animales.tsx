import Image from "next/image";
import type { Especie } from "@/data/tipos";

const RECORTE = {
  perro: { alt: "Golden retriever echado, mirando de frente", width: 1500, height: 1304 },
  gato: { alt: "Gato atigrado sentado", width: 900, height: 1529 },
};

/** Perro y gato recortados, con sombra y reflejo en el piso. Tamaños en `.escena`, globals.css. */
export function Animales({ solo }: { solo?: Especie }) {
  return (
    <div className={`escena ${solo ? "escena-solo" : ""}`}>
      {solo !== "gato" && <Animal especie="perro" sizes="(min-width: 1024px) 510px, 88vw" />}
      {solo !== "perro" && <Animal especie="gato" sizes={solo ? "240px" : "(min-width: 1024px) 190px, 32vw"} />}
    </div>
  );
}

function Animal({ especie, sizes }: { especie: Especie; sizes: string }) {
  const { alt, ...medidas } = RECORTE[especie];
  const foto = { src: `/images/recorte-${especie}.webp`, sizes, ...medidas };
  return (
    <div className={`animal animal-${especie}`}>
      <Image {...foto} alt="" className="reflejo" />
      <Image {...foto} alt={alt} preload fetchPriority="high" />
    </div>
  );
}
