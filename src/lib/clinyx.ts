import { EQUIPO } from "../data/equipo.ts";
import { servicio } from "../data/servicios.ts";
import type { Contacto, Reserva } from "./esquemas.ts";
import { fechaLarga } from "./formato.ts";
import { formatearRut } from "./rut.ts";
import { normalizarMovil } from "./telefono.ts";

export const VERSION_CONSENTIMIENTO = "nortevet-ley21719-2026-12";

/** Contrato de POST /api/leads/ingest en ClinyxApp: servicio, consentimientoEl y versionConsentimiento. */
export function aClinyx(d: Reserva | Contacto, codigo: string, ahora = new Date()) {
  const base = {
    nombre: d.nombre,
    correo: d.correo.toLowerCase(),
    telefono: normalizarMovil(d.telefono),
    origen: "contacto",
    consentimientoEl: ahora.toISOString(),
    versionConsentimiento: VERSION_CONSENTIMIENTO,
  };
  if (d.tipo === "contacto") return { ...base, servicio: "Contacto general", mensaje: d.mensaje };

  const profesional = EQUIPO.find((p) => p.id === d.profesionalId)?.nombre ?? "Primer médico disponible";
  return {
    ...base,
    servicio: servicio(d.servicioId).nombre,
    mensaje: [
      `Reserva ${codigo}: ${fechaLarga(d.fecha)}, ${d.hora} h. ${profesional}.`,
      `Paciente: ${d.mascota}, ${d.especie}, ${d.sexo}, ${d.etapa}${d.raza ? `, ${d.raza}` : ""}${d.peso ? `, ${d.peso} kg` : ""}.`,
      `Motivo: ${d.motivo}`,
      `RUT del tutor: ${formatearRut(d.rut)}. Abono: ${d.abono ? "eligió pagar en línea" : "no"}.`,
    ].join("\n"),
  };
}
