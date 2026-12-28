import Image from "next/image";

/** Fotos de estudio sobre fondo de color, servidas desde Unsplash (licencia gratuita). Autores en docs/fotos.md. */
const ESTUDIO: Record<string, string> = {
  "estudio-perro": "photo-1658337921250-10578c1372fa",
  "estudio-gato": "photo-1574158622682-e40e69881006",
  "estudio-gato-cielo": "photo-1648044251252-a9934072cf83",
  "estudio-gato-ocre": "photo-1596854372745-0906a0593bca",
  "estudio-perro-sentado": "photo-1658337922280-ba1d00c741cb",
};

/** Foto que llena su marco. El padre define tamaño y proporción. */
export function Foto({
  nombre,
  alt,
  sizes,
  className = "",
  posicion,
  portada = false,
}: {
  nombre: string;
  alt: string;
  sizes: string;
  className?: string;
  posicion?: string;
  portada?: boolean;
}) {
  const estudio = ESTUDIO[nombre];
  return (
    <Image
      src={estudio ? `https://images.unsplash.com/${estudio}?w=1400&q=80&auto=format&fit=max` : `/images/${nombre}.webp`}
      unoptimized={Boolean(estudio)}
      alt={alt}
      fill
      sizes={sizes}
      preload={portada}
      fetchPriority={portada ? "high" : undefined}
      style={posicion ? { objectPosition: posicion } : undefined}
      className={`object-cover ${className}`}
    />
  );
}
