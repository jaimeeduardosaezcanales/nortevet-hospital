import { EQUIPO } from "@/data/equipo";
import { esEspecie, esEtapa } from "@/data/tipos";
import { servicioPorId } from "@/data/servicios";
import { formatearMovil } from "@/lib/telefono";

export const VACIO = {
  especie: "",
  servicioId: "",
  mascota: "",
  sexo: "",
  etapa: "",
  peso: "",
  raza: "",
  motivo: "",
  fecha: "",
  hora: "",
  profesionalId: "",
  nombre: "",
  rut: "",
  telefono: "",
  correo: "",
  consentimiento: false,
  abono: false,
};
export type Borrador = typeof VACIO;

export interface Comprobante {
  codigo: string;
  modo: "demo" | "real";
  servicioId: string;
  mascota: string;
  fecha: string;
  hora: string;
  profesionalId: string;
}

const BORRADOR = "nortevet:borrador";
const COMPROBANTE = "nortevet:comprobante";

/** sessionStorage puede estar bloqueado: la reserva funciona igual, solo sin recordar. */
function leer<T>(clave: string): Partial<T> | null {
  try {
    return JSON.parse(sessionStorage.getItem(clave) ?? "null") as Partial<T> | null;
  } catch {
    return null;
  }
}
function escribir(clave: string, valor: unknown) {
  try {
    sessionStorage.setItem(clave, JSON.stringify(valor));
  } catch {}
}

/** El RUT y el consentimiento no se guardan: se piden de nuevo si recarga la página. */
export const guardarBorrador = (b: Borrador) => escribir(BORRADOR, { ...b, rut: "", consentimiento: false });
export const guardarComprobante = (c: Comprobante) => {
  escribir(COMPROBANTE, c);
  try {
    sessionStorage.removeItem(BORRADOR);
  } catch {}
};
export const leerComprobante = () => leer<Comprobante>(COMPROBANTE) as Comprobante | null;

/** Lo que trae el enlace manda sobre lo que quedó guardado. */
export function borradorInicial(q: URLSearchParams): Borrador {
  const b: Borrador = { ...VACIO, ...leer<Borrador>(BORRADOR) };
  const especie = q.get("especie");
  const etapa = q.get("etapa");
  const servicio = servicioPorId(q.get("servicio"));
  if (esEspecie(especie)) b.especie = especie;
  if (esEtapa(etapa)) b.etapa = etapa;
  if (servicio?.modo === "agenda") {
    b.servicioId = servicio.id;
    if (servicio.especies.length === 1) b.especie = servicio.especies[0];
  }
  if (!esEspecie(b.especie) || !servicioPorId(b.servicioId)?.especies.includes(b.especie)) {
    if (b.especie) b.servicioId = "";
  }
  b.motivo = q.get("motivo")?.slice(0, 500) || b.motivo;
  const profesional = q.get("profesional");
  if (EQUIPO.some((p) => p.agenda && p.id === profesional)) b.profesionalId = profesional!;
  b.telefono = formatearMovil(b.telefono);
  return b;
}
