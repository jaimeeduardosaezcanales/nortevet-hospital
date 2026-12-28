import { z } from "zod";
import { EQUIPO } from "../data/equipo.ts";
import { servicioPorId } from "../data/servicios.ts";
import { validarRut } from "./rut.ts";
import { normalizarMovil } from "./telefono.ts";

/* Las mismas reglas corren en el formulario y en el servidor. */
const linea = (falta: string, max: number) =>
  z.string({ error: falta }).trim().min(2, falta).max(max, `Máximo ${max} caracteres.`);
const opcional = (max: number) => z.string().trim().max(max, `Máximo ${max} caracteres.`).default("");

const tutor = {
  nombre: linea("Escribe tu nombre y apellido.", 80),
  telefono: z
    .string({ error: "Escribe tu WhatsApp." })
    .refine((v) => normalizarMovil(v) !== null, "Revisa el número: +56 9 y ocho dígitos más."),
  correo: z.email("Revisa tu correo.").max(120, "Máximo 120 caracteres."),
  consentimiento: z.literal(true, { error: "Necesitamos tu autorización para gestionar la atención." }),
};

const PASO_SERVICIO = z.object({
  especie: z.enum(["perro", "gato"], { error: "Elige si es perro o gato." }),
  servicioId: z
    .string({ error: "Elige una atención." })
    .refine((id) => servicioPorId(id)?.modo === "agenda", "Elige una atención que se reserve con hora."),
});

const PASO_MASCOTA = z.object({
  mascota: linea("Escribe el nombre de tu mascota.", 40),
  sexo: z.enum(["hembra", "macho"], { error: "Elige una opción." }),
  etapa: z.enum(["cachorro", "adulto", "senior"], { error: "Elige una etapa." }),
  peso: z.string().trim().regex(/^(\d{1,3}([.,]\d{1,2})?)?$/, "Escribe solo el número, por ejemplo 12,5.").default(""),
  raza: opcional(60),
  motivo: linea("Cuéntanos brevemente el motivo.", 500),
});

const PASO_FECHA = z.object({
  fecha: z.string({ error: "Elige un día." }).regex(/^\d{4}-\d{2}-\d{2}$/, "Elige un día."),
  hora: z.string({ error: "Elige una hora." }).regex(/^\d{2}:\d{2}$/, "Elige una hora."),
  profesionalId: z
    .string()
    .default("")
    .refine((id) => id === "" || EQUIPO.some((p) => p.id === id && p.agenda), "Elige un profesional de la lista."),
});

const PASO_TUTOR = z.object({
  ...tutor,
  rut: z.string({ error: "Escribe tu RUT." }).refine(validarRut, "Revisa el RUT: el dígito verificador no calza."),
  abono: z.boolean().default(false),
});

const calzaEspecie = (r: { servicioId: string; especie: "perro" | "gato" }) =>
  servicioPorId(r.servicioId)?.especies.includes(r.especie) ?? false;
const NO_CALZA = { path: ["servicioId"], error: "Esa atención no corresponde a la especie elegida." };

/** Validación de cada paso del formulario, en orden. */
export const PASOS = [PASO_SERVICIO.refine(calzaEspecie, NO_CALZA), PASO_MASCOTA, PASO_FECHA, PASO_TUTOR] as const;

export const RESERVA = z
  .object({
    tipo: z.literal("reserva"),
    ...PASO_SERVICIO.shape,
    ...PASO_MASCOTA.shape,
    ...PASO_FECHA.shape,
    ...PASO_TUTOR.shape,
  })
  .refine(calzaEspecie, NO_CALZA);

export const CONTACTO = z.object({
  tipo: z.literal("contacto"),
  ...tutor,
  mensaje: linea("Escribe tu consulta.", 1500),
});

export const INGESTA = z.discriminatedUnion("tipo", [RESERVA, CONTACTO]);
export type Reserva = z.infer<typeof RESERVA>;
export type Contacto = z.infer<typeof CONTACTO>;

/** Primer mensaje de cada campo, listo para pintar junto al input. */
export function erroresPorCampo(error: z.ZodError): Record<string, string> {
  const salida: Record<string, string> = {};
  for (const i of error.issues) salida[String(i.path[0] ?? "general")] ??= i.message;
  return salida;
}
