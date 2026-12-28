/** Contacto: llega al WhatsApp público de Studio Onyx, dueño de esta muestra. */
const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP || "56945571029").replace(/\D/g, "");

export const SITE = {
  name: "NorteVet",
  descriptor: "Hospital veterinario y urgencias 24/7",
  description:
    "Hospital veterinario boutique en Valdivia: urgencias 24/7, medicina felina, cirugía, laboratorio propio y reserva en línea.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nortevet-hospital.vercel.app").replace(/\/$/, ""),
  whatsapp: WHATSAPP,
  telefono: `+${WHATSAPP}`,
  telefonoVisible: WHATSAPP.replace(/^56(\d)(\d{4})(\d{4})$/, "+56 $1 $2 $3"),
  correo: "hola@studioonyx.cl",
  ciudad: "Valdivia",
  region: "Región de Los Ríos",
  sector: "Isla Teja, Valdivia",
  /** Centro del sector, no una dirección: es un hospital conceptual. */
  geo: { lat: -39.8133, lng: -73.2538 },
  /** Un hospital que no existe no debe aparecer en Google. */
  indexar: process.env.NEXT_PUBLIC_INDEXAR === "1",
} as const;

export const ABONO_CLP = Number(process.env.NEXT_PUBLIC_ABONO_MONTO_CLP) || 15000;

export const AVISO_DEMO =
  "NorteVet es un caso conceptual de Studio Onyx. El equipo, los pacientes y los aranceles son ilustrativos.";

export const NAV = [
  { href: "/urgencias", label: "Urgencias" },
  { href: "/especialidades", label: "Especialidades" },
  { href: "/planes", label: "Planes" },
  { href: "/equipo", label: "Equipo" },
  { href: "/carnet-digital", label: "Carnet digital" },
  { href: "/contacto", label: "Contacto" },
] as const;
