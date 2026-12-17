export const CLINIC = {
  doctor: "Dra. Sofía Larraín, M.V.",
  specialty: "Hospital Veterinario Boutique & Urgencias 24/7",
  address: "Av. Pedro Montt 1850, Valdivia",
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
    id: "consulta-preventiva",
    name: "Consulta General & Control Sano",
    category: "Medicina Preventiva",
    durationMin: 35,
    estimatedFromClp: 24000,
    summary: "Examen físico completo, control de peso, calendario de vacunas y carnet digital con avisos.",
  },
  {
    id: "urgencia-24h",
    name: "Urgencia & Triaje 24/7",
    category: "Urgencias",
    durationMin: 40,
    estimatedFromClp: 35000,
    summary: "Estabilización inmediata, box separado perro/gato y laboratorio clínico con resultados en 15 min.",
  },
  {
    id: "laboratorio-imagen",
    name: "Perfil Bioquímico + Ecografía",
    category: "Diagnóstico",
    durationMin: 45,
    estimatedFromClp: 58000,
    summary: "Diagnóstico en el mismo día sin derivaciones externas ni esperas innecesarias.",
  },
  {
    id: "plan-preventivo",
    name: "Plan Preventivo Anual (Perro / Gato)",
    category: "Suscripción",
    durationMin: 30,
    estimatedFromClp: 19900,
    summary: "Consultas ilimitadas, vacunas anuales, desparasitación trimestral y 20% OFF en urgencias.",
  },
];

export function formatClp(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}
