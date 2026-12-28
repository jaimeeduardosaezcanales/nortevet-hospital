/** Consulta programada. Las urgencias atienden siempre. 0 = domingo. */
export const JORNADA: Record<number, { abre: string; cierra: string } | null> = {
  0: null,
  1: { abre: "09:00", cierra: "19:00" },
  2: { abre: "09:00", cierra: "19:00" },
  3: { abre: "09:00", cierra: "19:00" },
  4: { abre: "09:00", cierra: "19:00" },
  5: { abre: "09:00", cierra: "19:00" },
  6: { abre: "10:00", cierra: "14:00" },
};

export const HORARIOS = [
  { dias: "Lunes a viernes", horas: "09:00 a 19:00", detalle: "Consulta programada" },
  { dias: "Sábado", horas: "10:00 a 14:00", detalle: "Consulta programada" },
  { dias: "Todos los días", horas: "24 horas", detalle: "Urgencias, también festivos" },
] as const;
