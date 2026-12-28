import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/data/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...NAV.map((n) => n.href), "/agendar"].map((ruta) => ({
    url: `${SITE.url}${ruta}`,
    changeFrequency: "monthly",
    priority: ruta === "" ? 1 : 0.8,
  }));
}
