// Clínica, equipo, horario y valores ficticios: es una muestra de Studio Onyx.
export const CLINIC = {
  doctor: "Dra. Sofía Larraín",
  specialty: "Clínica veterinaria de barrio",
  address: "Calle de ejemplo 123, Valdivia",
  tenantSlug: "nortevet",
  abonoMontoClp: 15000,
} as const;

export interface TreatmentOption {
  id: string;
  name: string;
  category: string;
  durationMin: number;
  estimatedFromClp: number;
  summary: string;
}

export const TREATMENTS: TreatmentOption[] = [
  {
    id: "consulta",
    name: "Consulta general",
    category: "Consulta",
    durationMin: 30,
    estimatedFromClp: 20000,
    summary: "Revisión completa, peso y un plan claro de qué hacer después.",
  },
  {
    id: "vacunas",
    name: "Vacunas",
    category: "Prevención",
    durationMin: 20,
    estimatedFromClp: 18000,
    summary: "Para cachorros y adultos. Anotamos en el carnet cuándo toca la próxima.",
  },
  {
    id: "desparasitacion",
    name: "Desparasitación",
    category: "Prevención",
    durationMin: 15,
    estimatedFromClp: 9000,
    summary: "Interna y externa, según el peso de tu mascota.",
  },
  {
    id: "microchip",
    name: "Microchip",
    category: "Prevención",
    durationMin: 15,
    estimatedFromClp: 15000,
    summary: "Lo instalamos y te ayudamos con la inscripción en el registro de mascotas.",
  },
  {
    id: "esterilizacion",
    name: "Esterilización",
    category: "Cirugía",
    durationMin: 90,
    estimatedFromClp: 60000,
    summary: "Con evaluación previa y control después de la cirugía.",
  },
  {
    id: "examenes",
    name: "Exámenes de sangre",
    category: "Diagnóstico",
    durationMin: 20,
    estimatedFromClp: 25000,
    summary: "Tomamos la muestra en la consulta y te explicamos el resultado.",
  },
];

export const HOURS = [
  { days: "Lunes a viernes", time: "10:00 a 19:00" },
  { days: "Sábado", time: "10:00 a 14:00" },
  { days: "Domingo y festivos", time: "Cerrado" },
] as const;

export const FIRST_VISIT = [
  { title: "El carnet de vacunas", text: "Si no lo tienes, igual atendemos y partimos uno nuevo." },
  { title: "Correa o transportador", text: "Los gatos, siempre en transportador: llegan más tranquilos." },
  { title: "Sus remedios y exámenes", text: "Una foto de la caja o del último examen también sirve." },
] as const;

export const FAQ = [
  {
    q: "¿Necesito pedir hora?",
    a: "Sí, así no esperas con tu mascota en la sala. Escríbenos por WhatsApp y te confirmamos.",
  },
  {
    q: "¿Qué hago si es una urgencia?",
    a: "Llama antes de salir, no escribas. Te decimos si podemos recibirte o a dónde ir.",
  },
  {
    q: "¿Atienden de noche?",
    a: "No. Fuera de horario, aquí va el centro de urgencias al que la clínica deriva.",
  },
  {
    q: "¿Cómo puedo pagar?",
    a: "Con efectivo, transferencia o tarjeta, en la clínica.",
  },
] as const;

export function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
