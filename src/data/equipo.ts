export interface Profesional {
  id: string;
  nombre: string;
  iniciales: string;
  area: string;
  formacion: string;
  experiencia: number;
  enfoque: string;
  horario: string;
  /** Aparece como opción al agendar. */
  agenda: boolean;
}

/* Personas ficticias: por eso se muestran con iniciales y no con fotos de terceros. */
export const EQUIPO: Profesional[] = [
  {
    id: "larrain",
    nombre: "Dra. Sofía Larraín",
    iniciales: "SL",
    area: "Dirección médica",
    formacion: "Médica veterinaria, posgrado en medicina interna",
    experiencia: 16,
    enfoque: "Revisa los casos complejos y define los protocolos de cada unidad.",
    horario: "Lunes a viernes, 09:00 a 17:00",
    agenda: true,
  },
  {
    id: "reyes",
    nombre: "Dra. Antonia Reyes",
    iniciales: "AR",
    area: "Medicina felina",
    formacion: "Médica veterinaria, diplomado en medicina felina",
    experiencia: 11,
    enfoque: "Consulta sin forzar: el gato sale del transportador cuando quiere.",
    horario: "Lunes a sábado, según agenda",
    agenda: true,
  },
  {
    id: "oyarzun",
    nombre: "Dr. Matías Oyarzún",
    iniciales: "MO",
    area: "Cirugía de tejidos blandos",
    formacion: "Médico veterinario, posgrado en cirugía",
    experiencia: 13,
    enfoque: "Explica cada cirugía y su alternativa antes de pedir una decisión.",
    horario: "Martes a viernes, 09:00 a 18:00",
    agenda: true,
  },
  {
    id: "huenchuman",
    nombre: "Dra. Carla Huenchumán",
    iniciales: "CH",
    area: "Imagenología",
    formacion: "Médica veterinaria, posgrado en diagnóstico por imágenes",
    experiencia: 9,
    enfoque: "Radiografía y ecografía con el menor manejo posible del paciente.",
    horario: "Lunes, miércoles y viernes",
    agenda: false,
  },
  {
    id: "vera",
    nombre: "Dr. Ignacio Vera",
    iniciales: "IV",
    area: "Urgencias nocturnas",
    formacion: "Médico veterinario, formación en urgencia y cuidados críticos",
    experiencia: 8,
    enfoque: "Estabiliza primero y conversa el presupuesto apenas el paciente está seguro.",
    horario: "Turno de noche, 20:00 a 08:00",
    agenda: false,
  },
];

export const INSTALACIONES = [
  { nombre: "Pabellón quirúrgico", detalle: "Anestesia inhalatoria y monitoreo durante toda la cirugía.", foto: "pabellon" },
  { nombre: "Laboratorio propio", detalle: "Hemograma y bioquímica en unos 15 minutos.", foto: "laboratorio" },
  { nombre: "Rayos X digital", detalle: "Imagen inmediata y copia para el tutor.", foto: null },
  { nombre: "Ecógrafo Doppler", detalle: "Abdomen, gestación y flujo sanguíneo.", foto: null },
  { nombre: "Oxigenoterapia", detalle: "Jaula y mascarilla listas en el box de urgencias.", foto: null },
  { nombre: "Hospitalización separada", detalle: "Una sala para gatos, una para perros y otra para infecciosos.", foto: null },
] as const;
