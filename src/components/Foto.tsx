import Image from "next/image";

/** Foto local que llena su marco. El padre define tamaño y proporción. */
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
  return (
    <Image
      src={`/images/${nombre}.webp`}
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
