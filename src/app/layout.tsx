import type { Metadata, Viewport } from "next";
import { BarraMovil } from "@/components/estructura/BarraMovil";
import { BotonWhatsapp } from "@/components/estructura/BotonWhatsapp";
import { Encabezado } from "@/components/estructura/Encabezado";
import { Pie } from "@/components/estructura/Pie";
import { SITE } from "@/data/sitio";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}, hospital veterinario 24/7 en ${SITE.ciudad}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: SITE.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Un golden retriever y un gato atigrado delante de la palabra Veterinaria" }],
  },
  twitter: { card: "summary_large_image" },
  robots: SITE.indexar ? undefined : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#f4f4f6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={fontVariables}>
      <body>
        <a
          href="#contenido"
          className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-md bg-surface px-4 py-3 font-semibold focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <Pie />
        <BarraMovil />
        <BotonWhatsapp />
      </body>
    </html>
  );
}
