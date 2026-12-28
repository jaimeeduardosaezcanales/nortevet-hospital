import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Animales } from "@/components/piezas/Animales";
import { FormularioContacto } from "@/components/piezas/FormularioContacto";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HORARIOS } from "@/data/horarios";
import { SITE } from "@/data/sitio";
import { meta } from "@/lib/seo";
import { enlaceWhatsapp } from "@/lib/whatsapp";

export const metadata = meta(
  "/contacto",
  "Contacto y cómo llegar",
  "Isla Teja, Valdivia. Horarios de consulta y urgencias, estacionamiento, teléfono, WhatsApp y formulario."
);

const { lat, lng } = SITE.geo;
const MAPA = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.02}%2C${lat - 0.011}%2C${lng + 0.02}%2C${lat + 0.011}&layer=mapnik`;

export default function Contacto() {
  return (
    <>
      <section className="shell pt-12 lg:pt-14">
        <h1 className="titulo-xl">Estamos en {SITE.sector.split(",")[0]}</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Via
            href={`tel:${SITE.telefono}`}
            tono="bg-primary-deep text-on-deep hover:bg-primary-hover"
            icono={<Phone className="h-6 w-6" aria-hidden="true" />}
            titulo="Llamar"
            texto={SITE.telefonoVisible}
          />
          <Via
            href={enlaceWhatsapp("Hola NorteVet, tengo una consulta.")}
            externo
            tono="bg-perro hover:bg-[#e2b17e]"
            icono={<WhatsAppIcon className="h-6 w-6 fill-current" />}
            titulo="WhatsApp"
            texto="Consultas que no son urgentes"
          />
          <Via
            href={`mailto:${SITE.correo}`}
            tono="bg-surface hover:bg-surface-alt"
            icono={<Mail className="h-6 w-6" aria-hidden="true" />}
            titulo="Correo"
            texto={SITE.correo}
          />
        </div>
      </section>

      <section className="shell pt-4 pb-[clamp(4.5rem,9vw,8rem)]">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col overflow-hidden rounded-lg bg-surface lg:col-span-7">
            <iframe
              title={`Mapa de ${SITE.sector}`}
              src={MAPA}
              loading="lazy"
              className="h-96 w-full grow bg-surface-alt grayscale lg:min-h-[28rem]"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="boton boton-primario"
                >
                  <MapPin className="h-5 w-5" aria-hidden="true" /> Abrir en Google Maps
                </a>
                <a href={`https://waze.com/ul?ll=${lat}%2C${lng}&navigate=yes`} target="_blank" rel="noreferrer" className="boton boton-linea">
                  <Navigation className="h-5 w-5" aria-hidden="true" /> Abrir en Waze
                </a>
              </div>
              <p className="mt-4 text-sm text-on-surface-variant">Ubicación referencial del sector: NorteVet es un hospital conceptual.</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="grow rounded-lg bg-surface p-6 sm:p-9">
              <h2 className="titulo-l">Horarios</h2>
              <dl className="mt-6 divide-y divide-border">
                {HORARIOS.map((h) => (
                  <div key={h.dias} className="flex justify-between gap-6 py-4">
                    <dt>
                      <span className="text-lg font-semibold">{h.dias}</span>
                      <span className="block text-on-surface-variant">{h.detalle}</span>
                    </dt>
                    <dd className="shrink-0 text-lg font-semibold">{h.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-lg bg-surface-alt p-6 sm:p-9">
              <h2 className="titulo-m">Estacionamiento</h2>
              <p className="mt-2">
                Gratis para pacientes, con dos lugares frente al acceso de urgencias. Si vienes con un gato, estaciona al costado izquierdo: su
                entrada queda a pocos pasos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* El gato espera junto al formulario; en celular se oculta para no alejar los campos. */}
      <section className="tarima">
        <div className="shell grid gap-x-16 lg:grid-cols-12">
          <div className="flex flex-col justify-between pt-[clamp(4.5rem,9vw,8rem)] lg:col-span-5">
            <div>
              <h2 className="titulo-l">Escríbenos</h2>
              <p className="mt-4 max-w-sm text-lg text-on-surface-variant">
                Para presupuestos, segundas opiniones o dudas de un plan. Si tu mascota está mal ahora, no escribas: llama.
              </p>
            </div>
            <div className="mt-8 hidden lg:block">
              <Animales solo="gato" />
            </div>
          </div>
          <div className="pt-8 pb-[clamp(4.5rem,9vw,8rem)] lg:col-span-7 lg:pt-[clamp(4.5rem,9vw,8rem)]">
            <FormularioContacto />
          </div>
        </div>
      </section>
    </>
  );
}

function Via({
  href,
  icono,
  titulo,
  texto,
  tono,
  externo = false,
}: {
  href: string;
  icono: React.ReactNode;
  titulo: string;
  texto: string;
  tono: string;
  externo?: boolean;
}) {
  return (
    <a
      href={href}
      {...(externo && { target: "_blank", rel: "noreferrer" })}
      className={`flex items-center gap-4 rounded-lg p-6 transition-colors sm:min-h-52 sm:flex-col sm:items-start sm:justify-between sm:p-8 ${tono}`}
    >
      {icono}
      <span>
        <span className="titulo-l block font-display">{titulo}</span>
        <span className="mt-1 block">{texto}</span>
      </span>
    </a>
  );
}
