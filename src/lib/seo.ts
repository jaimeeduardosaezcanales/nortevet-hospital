import type { Metadata } from "next";
import { JORNADA } from "../data/horarios.ts";
import { SITE } from "../data/sitio.ts";

/** Next reemplaza openGraph completo por página: aquí se arma entero para no perder la imagen. */
export function meta(ruta: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_CL",
      siteName: SITE.name,
      url: ruta,
      title: `${title} | ${SITE.name}`,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Un golden retriever y un gato atigrado delante de la palabra Veterinaria" }],
    },
  };
}

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const hospitalJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/og.jpg`,
  telephone: SITE.telefono,
  email: SITE.correo,
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: SITE.ciudad, addressRegion: SITE.region, addressCountry: "CL" },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: DIAS, opens: "00:00", closes: "23:59" },
  department: {
    "@type": "VeterinaryCare",
    name: "Consulta programada",
    openingHoursSpecification: Object.entries(JORNADA).flatMap(([d, j]) =>
      j ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DIAS[Number(d)], opens: j.abre, closes: j.cierra }] : [],
    ),
  },
});
