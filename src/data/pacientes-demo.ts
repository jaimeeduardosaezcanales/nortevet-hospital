import type { Especie } from "./tipos.ts";

/** Días respecto de hoy: así la demostración nunca queda vencida. */
export interface PacienteDemo {
  especie: Especie;
  nombre: string;
  ficha: string;
  peso: string;
  microchip: string;
  foto: string;
  alt: string;
  vacunas: { nombre: string; aplicada: number; proxima: number }[];
  historial: { hace: number; titulo: string; detalle: string }[];
  receta: { nombre: string; indicacion: string };
  laboratorio: { examen: string; valor: number; unidad: string; min: number; max: number }[];
}

export const PACIENTES: Record<Especie, PacienteDemo> = {
  perro: {
    especie: "perro",
    nombre: "Toby",
    ficha: "Border collie, 4 años, macho",
    peso: "19,4 kg",
    microchip: "900 000 000 000 001",
    foto: "perro-retrato",
    alt: "Perro blanco y negro con la lengua afuera",
    vacunas: [
      { nombre: "Óctuple", aplicada: -353, proxima: 12 },
      { nombre: "Antirrábica", aplicada: -170, proxima: 195 },
      { nombre: "Desparasitación", aplicada: -40, proxima: 50 },
    ],
    historial: [
      { hace: 40, titulo: "Control y desparasitación", detalle: "Peso estable. Se recomienda limpieza dental." },
      { hace: 170, titulo: "Vacuna antirrábica", detalle: "Sin reacciones. Certificado disponible." },
      { hace: 353, titulo: "Consulta general", detalle: "Otitis leve en el oído derecho, resuelta en control." },
    ],
    receta: { nombre: "Limpiador ótico", indicacion: "Aplicar una vez por semana, según lo mostrado en consulta." },
    laboratorio: [
      { examen: "Hematocrito", valor: 46, unidad: "%", min: 37, max: 55 },
      { examen: "Creatinina", valor: 1.1, unidad: "mg/dL", min: 0.5, max: 1.8 },
      { examen: "Glucosa", valor: 92, unidad: "mg/dL", min: 70, max: 138 },
      { examen: "ALT", valor: 48, unidad: "U/L", min: 10, max: 100 },
    ],
  },
  gato: {
    especie: "gato",
    nombre: "Olivia",
    ficha: "Doméstica de pelo corto, 2 años, hembra",
    peso: "4,1 kg",
    microchip: "900 000 000 000 002",
    foto: "gato-sillon",
    alt: "Gata atigrada echada sobre un sillón",
    vacunas: [
      { nombre: "Triple felina", aplicada: -120, proxima: 245 },
      { nombre: "Leucemia felina", aplicada: -340, proxima: 25 },
      { nombre: "Antirrábica", aplicada: -120, proxima: 245 },
    ],
    historial: [
      { hace: 120, titulo: "Control felino y vacunas", detalle: "Examen normal. Se mantuvo tranquila en su manta." },
      { hace: 340, titulo: "Test retroviral y leucemia", detalle: "Test negativo. Segunda dosis aplicada." },
      { hace: 420, titulo: "Esterilización", detalle: "Alta el mismo día. Retiro de puntos sin complicaciones." },
    ],
    receta: { nombre: "Antiparasitario externo", indicacion: "Una pipeta al mes, solo la formulada para gatos." },
    laboratorio: [
      { examen: "Hematocrito", valor: 38, unidad: "%", min: 30, max: 45 },
      { examen: "Creatinina", valor: 1.4, unidad: "mg/dL", min: 0.8, max: 2.4 },
      { examen: "Glucosa", valor: 104, unidad: "mg/dL", min: 74, max: 159 },
      { examen: "ALT", valor: 52, unidad: "U/L", min: 12, max: 130 },
    ],
  },
};
