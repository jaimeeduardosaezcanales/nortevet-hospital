import { JORNADA } from "../data/horarios.ts";

const ZONA = "America/Santiago";
const PASO_MIN = 30;
const ANTICIPACION_MS = 60 * 60_000;
export const DIAS_VISIBLES = 14;

const partes = new Intl.DateTimeFormat("en-CA", {
  timeZone: ZONA,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function enChile(d: Date) {
  const p = Object.fromEntries(partes.formatToParts(d).map((x) => [x.type, x.value]));
  return { fecha: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
}

export const hoyEnChile = () => enChile(new Date()).fecha;

/** Hora de Chile → instante real. Respeta el cambio de hora porque pregunta el desfase a Intl. */
export function instante(fecha: string, hora: string): Date {
  const deseado = Date.parse(`${fecha}T${hora}:00Z`);
  let t = deseado;
  for (let i = 0; i < 2; i++) {
    const c = enChile(new Date(t));
    t += deseado - Date.parse(`${c.fecha}T${c.hora}:00Z`);
  }
  return new Date(t);
}

const aMin = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
const aHora = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Ocupación simulada: la misma fecha y hora siempre da el mismo resultado, en el navegador y el servidor. */
function ocupado(clave: string) {
  let h = 2166136261;
  for (const c of clave) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h ^ (h >>> 13)) >>> 0) % 100 < 38;
}

export interface Cupo {
  hora: string;
  libre: boolean;
}

export function cuposDelDia(fecha: string, ahora: Date): Cupo[] {
  const jornada = JORNADA[new Date(`${fecha}T12:00:00Z`).getUTCDay()];
  if (!jornada) return [];
  const cupos: Cupo[] = [];
  for (let m = aMin(jornada.abre); m < aMin(jornada.cierra); m += PASO_MIN) {
    const hora = aHora(m);
    if (instante(fecha, hora).getTime() - ahora.getTime() < ANTICIPACION_MS) continue;
    cupos.push({ hora, libre: !ocupado(`${fecha} ${hora}`) });
  }
  return cupos;
}

export function proximosDias(ahora: Date) {
  const base = Date.parse(`${enChile(ahora).fecha}T12:00:00Z`);
  return Array.from({ length: DIAS_VISIBLES }, (_, i) => {
    const fecha = new Date(base + i * 86_400_000).toISOString().slice(0, 10);
    return { fecha, libres: cuposDelDia(fecha, ahora).filter((c) => c.libre).length };
  });
}

export const cupoDisponible = (fecha: string, hora: string, ahora: Date) =>
  proximosDias(ahora).some((d) => d.fecha === fecha) &&
  cuposDelDia(fecha, ahora).some((c) => c.hora === hora && c.libre);
