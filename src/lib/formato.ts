const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
export const formatoClp = (n: number) => clp.format(n);

/** "2026-12-30" → "miércoles 30 de diciembre", sin depender de la zona horaria del equipo. */
export const fechaLarga = (fecha: string) =>
  new Intl.DateTimeFormat("es-CL", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(`${fecha}T12:00:00Z`))
    .replace(",", "");

export const duracion = (min: number | null) => (min === null ? "Según el caso" : `${min} min`);

/** Suma días a "2026-12-30" y devuelve "11-01-2027". */
export function fechaCorta(base: string, dias: number) {
  const [a, m, d] = new Date(Date.parse(`${base}T12:00:00Z`) + dias * 86_400_000).toISOString().slice(0, 10).split("-");
  return `${d}-${m}-${a}`;
}
