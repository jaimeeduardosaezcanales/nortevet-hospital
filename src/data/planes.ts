import { servicio } from "./servicios.ts";
import type { Especie, Etapa } from "./tipos.ts";

export interface Plan {
  mensual: number;
  prestaciones: { servicioId: string; cantidad: number }[];
}

export const PLANES: Record<Especie, Record<Etapa, Plan>> = {
  perro: {
    cachorro: {
      mensual: 14900,
      prestaciones: [
        { servicioId: "consulta-general", cantidad: 3 },
        { servicioId: "vacuna-octuple", cantidad: 3 },
        { servicioId: "vacuna-antirrabica", cantidad: 1 },
        { servicioId: "desparasitacion", cantidad: 4 },
        { servicioId: "microchip", cantidad: 1 },
      ],
    },
    adulto: {
      mensual: 11900,
      prestaciones: [
        { servicioId: "consulta-general", cantidad: 2 },
        { servicioId: "vacuna-octuple", cantidad: 1 },
        { servicioId: "vacuna-antirrabica", cantidad: 1 },
        { servicioId: "desparasitacion", cantidad: 4 },
        { servicioId: "perfil-bioquimico", cantidad: 1 },
      ],
    },
    senior: {
      mensual: 17900,
      prestaciones: [
        { servicioId: "control-senior", cantidad: 2 },
        { servicioId: "vacuna-octuple", cantidad: 1 },
        { servicioId: "vacuna-antirrabica", cantidad: 1 },
        { servicioId: "desparasitacion", cantidad: 4 },
        { servicioId: "perfil-bioquimico", cantidad: 2 },
        { servicioId: "presion-arterial", cantidad: 2 },
      ],
    },
  },
  gato: {
    cachorro: {
      mensual: 20900,
      prestaciones: [
        { servicioId: "consulta-felina", cantidad: 3 },
        { servicioId: "vacuna-triple-felina", cantidad: 3 },
        { servicioId: "test-retroviral", cantidad: 1 },
        { servicioId: "vacuna-leucemia", cantidad: 2 },
        { servicioId: "vacuna-antirrabica", cantidad: 1 },
        { servicioId: "desparasitacion", cantidad: 3 },
        { servicioId: "microchip", cantidad: 1 },
      ],
    },
    adulto: {
      mensual: 11900,
      prestaciones: [
        { servicioId: "consulta-felina", cantidad: 2 },
        { servicioId: "vacuna-triple-felina", cantidad: 1 },
        { servicioId: "vacuna-antirrabica", cantidad: 1 },
        { servicioId: "desparasitacion", cantidad: 3 },
        { servicioId: "perfil-bioquimico", cantidad: 1 },
      ],
    },
    senior: {
      mensual: 15900,
      prestaciones: [
        { servicioId: "consulta-felina", cantidad: 2 },
        { servicioId: "vacuna-triple-felina", cantidad: 1 },
        { servicioId: "vacuna-antirrabica", cantidad: 1 },
        { servicioId: "desparasitacion", cantidad: 2 },
        { servicioId: "perfil-bioquimico", cantidad: 2 },
        { servicioId: "presion-arterial", cantidad: 2 },
      ],
    },
  },
};

/** El ahorro sale de los aranceles sueltos: si un precio cambia, cambia solo. */
export function calcularPlan(especie: Especie, etapa: Etapa) {
  const plan = PLANES[especie][etapa];
  const detalle = plan.prestaciones.map((p) => {
    const s = servicio(p.servicioId);
    return { ...p, nombre: s.nombre, subtotal: s.desde * p.cantidad };
  });
  const suelto = detalle.reduce((total, d) => total + d.subtotal, 0);
  const anual = plan.mensual * 12;
  return { mensual: plan.mensual, detalle, suelto, anual, ahorro: suelto - anual };
}

export const mensualDesde = Math.min(...Object.values(PLANES).flatMap((e) => Object.values(e).map((p) => p.mensual)));

export const NO_INCLUYE = [
  "Urgencias, hospitalización y cirugías",
  "Medicamentos y alimentos",
  "Exámenes que no aparecen en la lista",
  "Tratamiento de enfermedades ya diagnosticadas",
] as const;

export const CONDICIONES = [
  { titulo: "Carencia", texto: "El primer control se usa desde el día uno. Los exámenes, desde el segundo mes." },
  { titulo: "Permanencia", texto: "El plan dura 12 meses, porque las prestaciones se reparten en el año." },
  {
    titulo: "Término anticipado",
    texto: "Puedes salir cuando quieras. Se compara lo usado a precio suelto con lo pagado y solo se cobra la diferencia.",
  },
  { titulo: "Cambio de etapa", texto: "Cuando tu mascota cambia de etapa, ajustamos el plan al renovar." },
] as const;
