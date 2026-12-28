import Image from "next/image";

/** Perro y gato recortados, con sombra y reflejo en el piso. Tamaños en `.escena`, globals.css. */
export function Animales() {
  return (
    <div className="escena">
      <Animal especie="perro" alt="Golden retriever echado, mirando de frente" ancho={1500} alto={1304} sizes="(min-width: 1024px) 510px, 88vw" />
      <Animal especie="gato" alt="Gato atigrado sentado a su lado" ancho={900} alto={1529} sizes="(min-width: 1024px) 190px, 32vw" />
    </div>
  );
}

function Animal({ especie, alt, ancho, alto, sizes }: { especie: "perro" | "gato"; alt: string; ancho: number; alto: number; sizes: string }) {
  const foto = { src: `/images/recorte-${especie}.webp`, width: ancho, height: alto, sizes };
  return (
    <div className={`animal animal-${especie}`}>
      <Image {...foto} alt="" className="reflejo" />
      <Image {...foto} alt={alt} preload fetchPriority="high" />
    </div>
  );
}
