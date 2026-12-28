export const SITE = {
  name: "NorteVet",
  slug: "nortevet",
  vertical: "clinic",
  tagline: "Clínica veterinaria para perros y gatos en Valdivia",
  description:
    "Muestra de Studio Onyx: sitio para una clínica veterinaria de barrio, con servicios, valores, horario y hora por WhatsApp.",
  url: "https://nortevet-hospital.vercel.app",
  lang: "es",
  locale: "es_CL",
  // Número ficticio: se muestra, pero ningún enlace lo usa.
  phoneDisplay: "+56 9 0000 0000",
  city: "Valdivia",
  // Sin número: WhatsApp abre con el mensaje escrito y deja elegir a quién enviarlo.
  whatsappHref(message = "Hola NorteVet, quiero pedir una hora.") {
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  },
} as const;
