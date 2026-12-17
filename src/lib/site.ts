export const SITE = {
  name: "NorteVet",
  slug: "nortevet",
  vertical: "clinic",
  tagline: "Medicina veterinaria preventiva, laboratorio propio y urgencias 24/7 con salas separadas perro y gato.",
  description: "Demo Veterinaria de Studio Onyx: hospital veterinario boutique con triaje interactivo, plan preventivo de vacunas y agenda online.",
  url: "https://nortevet.cl",
  lang: "es",
  locale: "es_CL",
  email: "urgencias@nortevet-demo.cl",
  phone: "56912345678",
  phoneDisplay: "+56 9 1234 5678",
  city: "Valdivia",
  whatsappHref(message = "Hola, me gustaría recibir más información.") {
    const clean = this.phone.replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  },
} as const;
