import type { MetadataRoute } from "next";
import { SITE } from "@/data/sitio";

/* Mientras sea una muestra, el noindex lo pone el layout. Aquí no se bloquea el rastreo:
   si Google no puede entrar, tampoco puede leer ese noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
