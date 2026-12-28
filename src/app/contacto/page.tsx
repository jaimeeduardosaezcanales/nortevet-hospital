import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { FormularioContacto } from "@/components/piezas/FormularioContacto";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HORARIOS } from "@/data/horarios";
import { SITE } from "@/data/sitio";
import { meta } from "@/lib/seo";
import { enlaceWhatsapp } from "@/lib/whatsapp";

export const metadata = meta(
  "/contacto",
  "Contacto y cómo llegar",
  "Isla Teja, Valdivia. Horarios de consulta y urgencias, estacionamiento, teléfono, WhatsApp y formulario.",
);

const { lat, lng } = SITE.geo;
const MAPA = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.02}%2C${lat - 0.011}%2C${lng + 0.02}%2C${lat + 0.011}&layer=mapnik`;

export default function Contacto() {
  return (
    <>
      <section className="shell pt-12 lg:pt-16">
        <h1 className="titulo-xl">Estamos en {SITE.sector.split(",")[0]}</h1>
        <div className="mt-6 grid gap-x-10 sm:grid-cols-3">
          <Via href={`tel:${SITE.telefono}`} icono={<Phone className="h-5 w-5" aria-hidden="true" />} titulo="Llamar" texto={SITE.telefonoVisible} />
          <Via href={enlaceWhatsapp("Hola NorteVet, tengo una consulta.")} externo icono={<WhatsAppIcon className="h-5 w-5 fill-current" />} titulo="WhatsApp" texto="Consultas que no son urgentes" />
          <Via href={`mailto:${SITE.correo}`} icono={<Mail className="h-5 w-5" aria-hidden="true" />} titulo="Correo" texto={SITE.correo} />
        </div>
      </section>

      <section className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <iframe title={`Mapa de ${SITE.sector}`} src={MAPA} loading="lazy" className="h-96 w-full rounded-lg border border-border bg-surface-alt lg:h-[30rem]" />
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`} target="_blank" rel="noreferrer" className="boton boton-primario">
              <MapPin className="h-5 w-5" aria-hidden="true" /> Abrir en Google Maps
            </a>
            <a href={`https://waze.com/ul?ll=${lat}%2C${lng}&navigate=yes`} target="_blank" rel="noreferrer" className="boton boton-linea">
              <Navigation className="h-5 w-5" aria-hidden="true" /> Abrir en Waze
            </a>
          </div>
          <p className="mt-4 text-sm text-on-surface-variant">Ubicación referencial del sector: NorteVet es un hospital conceptual.</p>
        </div>
        <div className="lg:col-span-5">
          <h2 className="titulo-l">Horarios</h2>
          <dl className="mt-5">
            {HORARIOS.map((h) => (
              <div key={h.dias} className="flex justify-between gap-6 border-t border-border py-4">
                <dt>
                  <span className="font-semibold">{h.dias}</span>
                  <span className="block text-on-surface-variant">{h.detalle}</span>
                </dt>
                <dd className="shrink-0 tabular-nums">{h.horas}</dd>
              </div>
            ))}
          </dl>
          <h2 className="titulo-m mt-10">Estacionamiento</h2>
          <p className="mt-2 text-on-surface-variant">
            Gratis para pacientes, con dos lugares frente al acceso de urgencias. Si vienes con un gato, estaciona al costado
            izquierdo: su entrada queda a pocos pasos.
          </p>
        </div>
      </section>

      <section className="bg-surface-alt">
        <div className="shell seccion grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="titulo-l">Escríbenos</h2>
            <p className="mt-4 max-w-sm text-on-surface-variant">
              Para presupuestos, segundas opiniones o dudas de un plan. Si tu mascota está mal ahora, no escribas: llama.
            </p>
          </div>
          <div className="lg:col-span-7">
            <FormularioContacto />
          </div>
        </div>
      </section>
    </>
  );
}

function Via({ href, icono, titulo, texto, externo = false }: { href: string; icono: React.ReactNode; titulo: string; texto: string; externo?: boolean }) {
  return (
    <a href={href} {...(externo && { target: "_blank", rel: "noreferrer" })} className="group flex min-h-20 items-center gap-4 border-t border-border-strong py-4">
      <span className="text-primary">{icono}</span>
      <span>
        <span className="block font-semibold group-hover:text-primary">{titulo}</span>
        <span className="block text-on-surface-variant">{texto}</span>
      </span>
    </a>
  );
}
